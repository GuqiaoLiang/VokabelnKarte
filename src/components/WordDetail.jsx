import React, { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import './WordDetail.css'

function WordDetail({ word, onClose, onDeleteWord }) {
  const { t } = useLanguage()
  const [isDeleting, setIsDeleting] = useState(false)
  if (!word) return null

  const getCategoryDisplayName = (category) => {
    return t(`category.${category}`)
  }

  const handleDelete = async () => {
    // Create a more user-friendly confirmation
    const confirmMessage = t('word.deleteConfirm', { word: word.word })
    const userConfirmed = window.confirm(confirmMessage)

    if (!userConfirmed) {
      return
    }

    setIsDeleting(true)
    try {
      await onDeleteWord(word.id)
      onClose()
    } catch (error) {
      console.error('Error deleting word:', error)
      alert(t('word.deleteError'))
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{t('word.details')}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="word-detail-content">
          <div className="word-header">
            <h3 className="german-word">{word.word}</h3>
            <span className="category-badge">
              {getCategoryDisplayName(word.category)}
            </span>
          </div>

          <div className="detail-section">
            <h4>{t('word.translation.title')}</h4>
            <p className="translation">{word.translation}</p>
          </div>

          {word.example && (
            <div className="detail-section">
              <h4>{t('word.example.title')}</h4>
              <p className="example">"{word.example}"</p>
            </div>
          )}

          <div className="detail-section">
            <h4>{t('word.added')}</h4>
            <p className="created-date">
              {new Date(word.createdAt || word.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        </div>

        <div className="modal-footer">
          <button
            className="delete-btn"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? t('common.deleting') : t('common.delete')}
          </button>
          <button className="close-detail-btn" onClick={onClose}>
            {t('word.close')}
          </button>
        </div>
      </div>
    </div>
  )
}

export default WordDetail