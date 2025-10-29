# VokabelnKarte

A German vocabulary learning tool with mind map visualization. This application helps German learners organize and visualize vocabulary words in an interactive mind map format.

## Features

- **Word Management**: Add, view, and organize German vocabulary words
- **Categories**: Organize words by parts of speech (nouns, verbs, adjectives, etc.)
- **Mind Map Visualization**: Interactive D3.js mind map showing word relationships
- **Search & Filter**: Find words quickly with search functionality
- **Multi-language Support**: Interface available in English, German, and Chinese
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Frontend
- React 18
- D3.js for mind map visualization
- Vite for build tooling
- CSS with custom properties for theming

### Backend
- Python FastAPI
- SQLite database
- RESTful API endpoints

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Python 3.8 or higher
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd VokabelnKarte
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   cd ..
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   python main.py
   ```
   The API will be available at `http://localhost:8000`

2. **Start the frontend development server** (in a new terminal)
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## API Endpoints

- `GET /api/words` - Get all words
- `GET /api/words?category={category}` - Get words by category
- `POST /api/words` - Add a new word
- `GET /api/words/{id}` - Get a specific word
- `GET /api/categories` - Get all categories
- `GET /api/stats` - Get word statistics

## Word Data Structure

```json
{
  "id": 1,
  "word": "Haus",
  "translation": "house",
  "example": "Das Haus ist groß.",
  "category": "nouns",
  "created_at": "2024-01-01T00:00:00Z"
}
```

## Color Scheme

- **Cinnamon Orange**: `#D2691E`
- **British Green**: `#004225`
- **Light Background**: `#f8f9fa`
- **White**: `#ffffff`

## Project Structure

```
VokabelnKarte/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── CategoryList.jsx
│   │   ├── MindMap.jsx
│   │   ├── WordForm.jsx
│   │   └── WordDetail.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── backend/
│   ├── main.py
│   └── requirements.txt
├── package.json
├── vite.config.js
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Future Enhancements

- User authentication and personal word collections
- Import/export functionality (CSV, JSON)
- Learning statistics and progress tracking
- Spaced repetition system for review
- Audio pronunciation
- Mobile app version