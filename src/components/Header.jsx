import React from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import SearchBox from './SearchBox'
import './Header.css'

function Header({ searchTerm, setSearchTerm, onAddWord, words }) {
  const { currentLanguage, changeLanguage, t } = useLanguage()

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">
          {t('app.title')}
          <span className="logo-subtitle">{t('app.subtitle')}</span>
        </h1>

        <div className="header-controls">
          <div className="language-selector">
            <select
              value={currentLanguage}
              onChange={(e) => changeLanguage(e.target.value)}
              className="language-select"
            >
              <option value="en">EN</option>
              <option value="de">DE</option>
              <option value="zh">ZH</option>
            </select>
          </div>

          <SearchBox
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            words={words}
          />

          <button
            className="add-word-btn"
            onClick={onAddWord}
          >
            + {t('add.word')}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header