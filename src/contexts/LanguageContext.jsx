import React, { createContext, useContext, useState, useEffect } from 'react'
import { getTranslation, setLanguage as setI18nLanguage, getCurrentLanguage } from '../i18n'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState(getCurrentLanguage())

  const changeLanguage = (lang) => {
    setI18nLanguage(lang)
    setCurrentLanguage(lang)
  }

  const t = (key) => {
    return getTranslation(key)
  }

  const value = {
    currentLanguage,
    changeLanguage,
    t
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}