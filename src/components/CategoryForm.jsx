import React, { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import './CategoryForm.css'

function CategoryForm({ onAddCategory, onClose }) {
  const { t } = useLanguage()
  const [categoryName, setCategoryName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (categoryName.trim()) {
      onAddCategory(categoryName.trim())
      setCategoryName('')
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{t('categories.add')}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="category-form">
          <div className="form-group">
            <label htmlFor="categoryName">{t('categories.name')}</label>
            <input
              type="text"
              id="categoryName"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              placeholder={t('categories.namePlaceholder')}
              required
              autoFocus
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              {t('common.cancel')}
            </button>
            <button type="submit" className="btn-primary">
              {t('common.add')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CategoryForm