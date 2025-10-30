from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import sqlite3
import json
from datetime import datetime

app = FastAPI(title="VokabelnKarte API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database setup
DATABASE_URL = "vocabulary.db"

def init_db():
    conn = sqlite3.connect(DATABASE_URL)
    cursor = conn.cursor()

    # Create words table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS words (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            word TEXT NOT NULL,
            translation TEXT NOT NULL,
            example TEXT,
            category TEXT NOT NULL,
            parent_id INTEGER DEFAULT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (parent_id) REFERENCES words(id)
        )
    """)

    # Create categories table for user-defined categories
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Insert default categories if empty
    cursor.execute("SELECT COUNT(*) FROM categories")
    if cursor.fetchone()[0] == 0:
        default_categories = ['nouns', 'verbs', 'adjectives', 'adverbs', 'phrases']
        cursor.executemany(
            "INSERT INTO categories (name) VALUES (?)",
            [(cat,) for cat in default_categories]
        )

    # Insert some sample data if empty
    cursor.execute("SELECT COUNT(*) FROM words")
    if cursor.fetchone()[0] == 0:
        sample_words = [
            ('Haus', 'house', 'Das Haus ist groß.', 'nouns', None),
            ('laufen', 'to run', 'Ich laufe jeden Tag.', 'verbs', None),
            ('schnell', 'fast', 'Er ist sehr schnell.', 'adjectives', None),
            ('Buch', 'book', 'Ich lese ein Buch.', 'nouns', None),
            ('essen', 'to eat', 'Wir essen zusammen.', 'verbs', None),
            ('schön', 'beautiful', 'Das ist sehr schön.', 'adjectives', None)
        ]
        cursor.executemany(
            "INSERT INTO words (word, translation, example, category, parent_id) VALUES (?, ?, ?, ?, ?)",
            sample_words
        )

    conn.commit()
    conn.close()

# Pydantic models
class WordBase(BaseModel):
    word: str
    translation: str
    example: Optional[str] = None
    category: str
    parent_id: Optional[int] = None

class WordCreate(WordBase):
    pass

class Word(WordBase):
    id: int
    created_at: str

    class Config:
        from_attributes = True

class CategoryBase(BaseModel):
    name: str

class CategoryCreate(CategoryBase):
    pass

class Category(CategoryBase):
    id: int
    created_at: str

    class Config:
        from_attributes = True

# Initialize database
init_db()

@app.get("/")
async def root():
    return {"message": "VokabelnKarte API is running!"}

@app.get("/words", response_model=List[Word])
async def get_words(category: Optional[str] = None):
    conn = sqlite3.connect(DATABASE_URL)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()

    if category and category != 'all':
        cursor.execute("SELECT * FROM words WHERE category = ? ORDER BY created_at DESC", (category,))
    else:
        cursor.execute("SELECT * FROM words ORDER BY created_at DESC")

    words = cursor.fetchall()
    conn.close()

    return [dict(word) for word in words]

@app.get("/words/{word_id}", response_model=Word)
async def get_word(word_id: int):
    conn = sqlite3.connect(DATABASE_URL)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM words WHERE id = ?", (word_id,))
    word = cursor.fetchone()
    conn.close()

    if word is None:
        raise HTTPException(status_code=404, detail="Word not found")

    return dict(word)

@app.post("/words", response_model=Word)
async def create_word(word: WordCreate):
    conn = sqlite3.connect(DATABASE_URL)
    cursor = conn.cursor()

    # Check if word already exists (same word and translation)
    cursor.execute(
        "SELECT id, parent_id FROM words WHERE word = ? AND translation = ? AND category = ?",
        (word.word, word.translation, word.category)
    )
    existing_word = cursor.fetchone()

    if existing_word:
        # Word already exists - handle according to improvement.md rules
        existing_id, existing_parent_id = existing_word

        if word.parent_id != existing_parent_id:
            # Different parent - add parent relationship without changing existing parent
            # This means we should create a new word with the new parent relationship
            cursor.execute(
                "INSERT INTO words (word, translation, example, category, parent_id) VALUES (?, ?, ?, ?, ?)",
                (word.word, word.translation, word.example, word.category, word.parent_id)
            )
            word_id = cursor.lastrowid
        else:
            # Same parent - overwrite the existing word
            cursor.execute(
                "UPDATE words SET example = ?, parent_id = ? WHERE id = ?",
                (word.example, word.parent_id, existing_id)
            )
            word_id = existing_id
    else:
        # New word - insert normally
        cursor.execute(
            "INSERT INTO words (word, translation, example, category, parent_id) VALUES (?, ?, ?, ?, ?)",
            (word.word, word.translation, word.example, word.category, word.parent_id)
        )
        word_id = cursor.lastrowid

    conn.commit()
    conn.close()

    # Reconnect with row_factory to get the created word
    conn = sqlite3.connect(DATABASE_URL)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM words WHERE id = ?", (word_id,))
    created_word = cursor.fetchone()
    conn.close()

    return dict(created_word)

@app.delete("/words/{word_id}")
async def delete_word(word_id: int):
    conn = sqlite3.connect(DATABASE_URL)
    cursor = conn.cursor()

    # Check if word exists
    cursor.execute("SELECT * FROM words WHERE id = ?", (word_id,))
    word = cursor.fetchone()
    if word is None:
        conn.close()
        raise HTTPException(status_code=404, detail="Word not found")

    # Delete the word
    cursor.execute("DELETE FROM words WHERE id = ?", (word_id,))
    conn.commit()
    conn.close()

    return {"message": "Word deleted successfully"}

@app.get("/categories", response_model=List[Category])
async def get_categories():
    conn = sqlite3.connect(DATABASE_URL)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM categories ORDER BY name")
    categories = cursor.fetchall()
    conn.close()

    return [dict(category) for category in categories]

@app.post("/categories", response_model=Category)
async def create_category(category: CategoryCreate):
    conn = sqlite3.connect(DATABASE_URL)
    cursor = conn.cursor()

    try:
        cursor.execute(
            "INSERT INTO categories (name) VALUES (?)",
            (category.name,)
        )
        category_id = cursor.lastrowid
        conn.commit()

        # Get the created category
        cursor.execute("SELECT * FROM categories WHERE id = ?", (category_id,))
        created_category = cursor.fetchone()
        conn.close()

        return dict(created_category)
    except sqlite3.IntegrityError:
        conn.close()
        raise HTTPException(status_code=400, detail="Category already exists")

@app.delete("/categories/{category_id}")
async def delete_category(category_id: int):
    conn = sqlite3.connect(DATABASE_URL)
    cursor = conn.cursor()

    # Check if category exists
    cursor.execute("SELECT * FROM categories WHERE id = ?", (category_id,))
    category = cursor.fetchone()
    if category is None:
        conn.close()
        raise HTTPException(status_code=404, detail="Category not found")

    # Check if category is used by any words
    cursor.execute("SELECT COUNT(*) FROM words WHERE category = ?", (category[1],))
    word_count = cursor.fetchone()[0]
    if word_count > 0:
        conn.close()
        raise HTTPException(status_code=400, detail="Cannot delete category with words")

    # Delete the category
    cursor.execute("DELETE FROM categories WHERE id = ?", (category_id,))
    conn.commit()
    conn.close()

    return {"message": "Category deleted successfully"}

@app.get("/stats")
async def get_stats():
    conn = sqlite3.connect(DATABASE_URL)
    cursor = conn.cursor()

    # Total words
    cursor.execute("SELECT COUNT(*) FROM words")
    total_words = cursor.fetchone()[0]

    # Words by category
    cursor.execute("SELECT category, COUNT(*) FROM words GROUP BY category")
    category_stats = {row[0]: row[1] for row in cursor.fetchall()}

    conn.close()

    return {
        "total_words": total_words,
        "category_stats": category_stats
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)