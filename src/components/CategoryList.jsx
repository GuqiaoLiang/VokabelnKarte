import React from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import './CategoryList.css'

function CategoryList({ categories, selectedCategory, onSelectCategory, wordCounts, onAddCategory }) {
  const { t } = useLanguage()

  const getCategoryDisplayName = (category) => {
    return t(`category.${category}`)
  }

  return (
    <div className="category-list">
      <div className="category-header">
        <h3 className="category-title">{t('categories.title')}</h3>
        <button
          className="add-category-btn"
          onClick={onAddCategory}
          title={t('categories.add')}
        >
          +
        </button>
      </div>
      <ul className="category-items">
        <li
          key="all"
          className={`category-item ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => onSelectCategory('all')}
        >
          <span className="category-name">
            {t('category.all')}
          </span>
          <span className="word-count">
            {wordCounts['all'] || 0}
          </span>
        </li>
        {categories.map(category => (
          <li
            key={category}
            className={`category-item ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => onSelectCategory(category)}
          >
            <span className="category-name">
              {getCategoryDisplayName(category)}
            </span>
            <span className="word-count">
              {wordCounts[category] || 0}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CategoryList