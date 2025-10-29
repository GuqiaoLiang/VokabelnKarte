import React, { useState, useRef, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import './SearchBox.css'

function SearchBox({ searchTerm, setSearchTerm, words }) {
  const { t } = useLanguage()
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const inputRef = useRef()
  const suggestionsRef = useRef()

  // Generate search suggestions
  useEffect(() => {
    if (!searchTerm.trim()) {
      setSuggestions([])
      setShowSuggestions(false)
      return
    }

    const searchTermLower = searchTerm.toLowerCase()
    const matchedWords = words.filter(word =>
      word.word.toLowerCase().includes(searchTermLower) ||
      word.translation.toLowerCase().includes(searchTermLower)
    )

    // Limit to 5 suggestions
    const limitedSuggestions = matchedWords.slice(0, 5)
    setSuggestions(limitedSuggestions)
    setShowSuggestions(limitedSuggestions.length > 0)
    setSelectedIndex(-1)
  }, [searchTerm, words])

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value)
  }

  const handleSuggestionClick = (word) => {
    setSearchTerm(word.word)
    setShowSuggestions(false)
    inputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    if (!showSuggestions) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setSelectedIndex(prev =>
          prev < suggestions.length - 1 ? prev + 1 : 0
        )
        break
      case 'ArrowUp':
        e.preventDefault()
        setSelectedIndex(prev =>
          prev > 0 ? prev - 1 : suggestions.length - 1
        )
        break
      case 'Enter':
        e.preventDefault()
        if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
          handleSuggestionClick(suggestions[selectedIndex])
        }
        break
      case 'Escape':
        setShowSuggestions(false)
        setSelectedIndex(-1)
        break
    }
  }

  const handleInputFocus = () => {
    if (suggestions.length > 0) {
      setShowSuggestions(true)
    }
  }

  const handleInputBlur = (e) => {
    // Delay hiding suggestions to allow for clicks
    setTimeout(() => {
      if (!suggestionsRef.current?.contains(document.activeElement)) {
        setShowSuggestions(false)
      }
    }, 150)
  }

  return (
    <div className="search-box-container">
      <div className="search-box">
        <input
          ref={inputRef}
          type="text"
          placeholder={t('search.placeholder')}
          value={searchTerm}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          className="search-input"
        />
        <span className="search-icon">🔍</span>
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div
          ref={suggestionsRef}
          className="suggestions-dropdown"
        >
          {suggestions.map((word, index) => (
            <div
              key={word.id}
              className={`suggestion-item ${
                index === selectedIndex ? 'selected' : ''
              }`}
              onClick={() => handleSuggestionClick(word)}
              onMouseEnter={() => setSelectedIndex(index)}
            >
              <div className="suggestion-word">
                <strong>{word.word}</strong>
                <span className="suggestion-translation">
                  {word.translation}
                </span>
              </div>
              <div className="suggestion-category">
                {t(`category.${word.category}`)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SearchBox