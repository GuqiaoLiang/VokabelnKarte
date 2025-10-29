import React, { useState, useEffect } from 'react'
import CategoryList from './components/CategoryList'
import MindMap from './components/MindMap'
import WordForm from './components/WordForm'
import WordDetail from './components/WordDetail'
import CategoryForm from './components/CategoryForm'
import Header from './components/Header'
import './App.css'

function App() {
  const [words, setWords] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedWord, setSelectedWord] = useState(null)
  const [showWordForm, setShowWordForm] = useState(false)
  const [showCategoryForm, setShowCategoryForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  // Load words from API
  const fetchWords = async (category = 'all') => {
    try {
      setLoading(true)
      const url = category === 'all' ? '/api/words' : `/api/words?category=${category}`
      const response = await fetch(url)
      if (!response.ok) throw new Error('Failed to fetch words')
      const data = await response.json()
      setWords(data)
    } catch (error) {
      console.error('Error fetching words:', error)
      // Check if backend is running and show helpful message
      if (error.message.includes('ECONNREFUSED') || error.message.includes('Failed to fetch')) {
        console.warn('Backend server not running. Using mock data. Run start.sh to start backend.')
      }
      // Fallback to mock data if API is not available
      const mockWords = [
        {
          id: 1,
          word: 'Haus',
          translation: 'house',
          example: 'Das Haus ist groß.',
          category: 'nouns',
          created_at: new Date().toISOString()
        },
        {
          id: 2,
          word: 'laufen',
          translation: 'to run',
          example: 'Ich laufe jeden Tag.',
          category: 'verbs',
          created_at: new Date().toISOString()
        },
        {
          id: 3,
          word: 'schnell',
          translation: 'fast',
          example: 'Er ist sehr schnell.',
          category: 'adjectives',
          created_at: new Date().toISOString()
        }
      ]
      setWords(mockWords)
    } finally {
      setLoading(false)
    }
  }

  // Load categories from API
  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories')
      if (!response.ok) throw new Error('Failed to fetch categories')
      const data = await response.json()
      setCategories(data.map(cat => cat.name))
    } catch (error) {
      console.error('Error fetching categories:', error)
      // Fallback to default categories
      setCategories(['nouns', 'verbs', 'adjectives', 'adverbs', 'phrases'])
    }
  }

  // Add new category
  const addCategory = async (categoryName) => {
    try {
      const response = await fetch('/api/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: categoryName }),
      })

      if (!response.ok) throw new Error('Failed to add category')

      const addedCategory = await response.json()
      setCategories(prev => [...prev, addedCategory.name])
      setShowCategoryForm(false)
    } catch (error) {
      console.error('Error adding category:', error)
      // Fallback to local state if API fails
      setCategories(prev => [...prev, categoryName])
      setShowCategoryForm(false)
    }
  }

  // Delete word
  const deleteWord = async (wordId) => {
    try {
      const response = await fetch(`/api/words/${wordId}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete word')

      // Remove word from local state
      setWords(prev => prev.filter(word => word.id !== wordId))
    } catch (error) {
      console.error('Error deleting word:', error)
      // Fallback to local state if API fails
      setWords(prev => prev.filter(word => word.id !== wordId))
    }
  }

  // Load initial data
  useEffect(() => {
    fetchWords()
    fetchCategories()
  }, [])

  const filteredWords = words.filter(word => {
    const matchesCategory = selectedCategory === 'all' || word.category === selectedCategory
    const matchesSearch = word.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         word.translation.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const addWord = async (newWord) => {
    try {
      const response = await fetch('/api/words', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newWord),
      })

      if (!response.ok) throw new Error('Failed to add word')

      const addedWord = await response.json()
      setWords(prev => [...prev, addedWord])
      setShowWordForm(false)
    } catch (error) {
      console.error('Error adding word:', error)
      // Fallback to local state if API fails
      const wordWithId = {
        ...newWord,
        id: Date.now(),
        created_at: new Date().toISOString()
      }
      setWords(prev => [...prev, wordWithId])
      setShowWordForm(false)
    }
  }

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    fetchWords(category === 'all' ? 'all' : category)
  }

  const allCategories = ['all', ...categories]

  return (
    <div className="app">
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onAddWord={() => setShowWordForm(true)}
        words={words}
      />

      <div className="app-content">
        <aside className="sidebar">
          <CategoryList
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategoryChange}
            onAddCategory={() => setShowCategoryForm(true)}
            wordCounts={{
              all: words.length,
              ...categories.reduce((acc, cat) => {
                acc[cat] = words.filter(w => w.category === cat).length
                return acc
              }, {})
            }}
          />
        </aside>

        <main className="main-content">
          <MindMap
            words={filteredWords}
            onWordClick={setSelectedWord}
            selectedCategory={selectedCategory}
          />
        </main>
      </div>

      {showWordForm && (
        <WordForm
          onAddWord={addWord}
          onClose={() => setShowWordForm(false)}
          categories={categories.filter(cat => cat !== 'all')}
          words={words}
        />
      )}

      {selectedWord && (
        <WordDetail
          word={selectedWord}
          onClose={() => setSelectedWord(null)}
          onDeleteWord={deleteWord}
        />
      )}

      {showCategoryForm && (
        <CategoryForm
          onAddCategory={addCategory}
          onClose={() => setShowCategoryForm(false)}
        />
      )}
    </div>
  )
}

export default App