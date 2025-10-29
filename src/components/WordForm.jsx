import React, { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import './WordForm.css'

function WordForm({ onAddWord, onClose, categories, words }) {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    word: '',
    translation: '',
    example: '',
    category: categories[0] || 'nouns',
    parent_id: null
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.word.trim() && formData.translation.trim()) {
      onAddWord(formData)
      setFormData({
        word: '',
        translation: '',
        example: '',
        category: categories[0] || 'nouns',
        parent_id: null
      })
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{t('word.add')}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="word-form">
          <div className="form-group">
            <label htmlFor="word">{t('word.german')} *</label>
            <input
              type="text"
              id="word"
              name="word"
              value={formData.word}
              onChange={handleChange}
              placeholder={t('word.german')}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="translation">{t('word.translation')} *</label>
            <input
              type="text"
              id="translation"
              name="translation"
              value={formData.translation}
              onChange={handleChange}
              placeholder={t('word.translation')}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="example">{t('word.example')}</label>
            <textarea
              id="example"
              name="example"
              value={formData.example}
              onChange={handleChange}
              placeholder={t('word.example')}
              rows="3"
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">{t('word.category')}</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {t(`category.${category}`)}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="parent_id">{t('word.parent')}</label>
            <select
              id="parent_id"
              name="parent_id"
              value={formData.parent_id || ''}
              onChange={handleChange}
            >
              <option value="">{t('word.noParent')}</option>
              {words
                .filter(word => word.category === formData.category)
                .map(word => (
                  <option key={word.id} value={word.id}>
                    {word.word} - {word.translation}
                  </option>
                ))}
            </select>
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              {t('word.cancel')}
            </button>
            <button type="submit" className="submit-btn">
              {t('word.submit')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default WordForm