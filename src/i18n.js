// Simple internationalization system
const translations = {
  en: {
    // Header
    'app.title': 'VokabelnKarte',
    'app.subtitle': 'German Vocabulary Learning Tool',
    'search.placeholder': 'Search words...',
    'add.word': 'Add Word',

    // Categories
    'categories.title': 'Categories',
    'categories.add': 'Add Category',
    'categories.name': 'Category Name',
    'categories.namePlaceholder': 'Enter category name...',
    'category.all': 'All Words',
    'category.nouns': 'Nouns',
    'category.verbs': 'Verbs',
    'category.adjectives': 'Adjectives',
    'category.adverbs': 'Adverbs',
    'category.phrases': 'Phrases',

    // Word Form
    'word.add': 'Add New Word',
    'word.german': 'German Word',
    'word.translation': 'Translation',
    'word.example': 'Example Sentence',
    'word.category': 'Category',
    'word.parent': 'Parent Word',
    'word.noParent': 'No Parent (Root)',
    // Common
    'common.cancel': 'Cancel',
    'common.add': 'Add',
    'common.delete': 'Delete',
    'common.deleting': 'Deleting...',
    'common.save': 'Save',

    'word.cancel': 'Cancel',
    'word.submit': 'Add Word',

    // Word Detail
    'word.details': 'Word Details',
    'word.translation.title': 'Translation',
    'word.example.title': 'Example Sentence',
    'word.added': 'Added',
    'word.close': 'Close',
    'word.deleteConfirm': 'Are you sure you want to delete this word?',
    'word.deleteError': 'Failed to delete word',

    // Empty state
    'empty.title': 'No words to display',
    'empty.message': 'Add some words to see them in the mind map!'
  },

  de: {
    // Header
    'app.title': 'VokabelnKarte',
    'app.subtitle': 'Deutsches Vokabel-Lerntool',
    'search.placeholder': 'Wörter suchen...',
    'add.word': 'Wort hinzufügen',

    // Categories
    'categories.title': 'Kategorien',
    'categories.add': 'Kategorie hinzufügen',
    'categories.name': 'Kategoriename',
    'categories.namePlaceholder': 'Kategoriename eingeben...',
    'category.all': 'Alle Wörter',
    'category.nouns': 'Nomen',
    'category.verbs': 'Verben',
    'category.adjectives': 'Adjektive',
    'category.adverbs': 'Adverbien',
    'category.phrases': 'Phrasen',

    // Word Form
    'word.add': 'Neues Wort hinzufügen',
    'word.german': 'Deutsches Wort',
    'word.translation': 'Übersetzung',
    'word.example': 'Beispielsatz',
    'word.category': 'Kategorie',
    'word.parent': 'Übergeordnetes Wort',
    'word.noParent': 'Kein Übergeordnetes (Wurzel)',
    // Common
    'common.cancel': 'Abbrechen',
    'common.add': 'Hinzufügen',
    'common.delete': 'Löschen',
    'common.deleting': 'Löschen...',
    'common.save': 'Speichern',

    'word.cancel': 'Abbrechen',
    'word.submit': 'Wort hinzufügen',

    // Word Detail
    'word.details': 'Wortdetails',
    'word.translation.title': 'Übersetzung',
    'word.example.title': 'Beispielsatz',
    'word.added': 'Hinzugefügt',
    'word.close': 'Schließen',
    'word.deleteConfirm': 'Sind Sie sicher, dass Sie dieses Wort löschen möchten?',
    'word.deleteError': 'Fehler beim Löschen des Wortes',

    // Empty state
    'empty.title': 'Keine Wörter zum Anzeigen',
    'empty.message': 'Fügen Sie einige Wörter hinzu, um sie in der Mind Map zu sehen!'
  },

  zh: {
    // Header
    'app.title': '词汇卡',
    'app.subtitle': '德语词汇学习工具',
    'search.placeholder': '搜索单词...',
    'add.word': '添加单词',

    // Categories
    'categories.title': '分类',
    'categories.add': '添加分类',
    'categories.name': '分类名称',
    'categories.namePlaceholder': '输入分类名称...',
    'category.all': '所有单词',
    'category.nouns': '名词',
    'category.verbs': '动词',
    'category.adjectives': '形容词',
    'category.adverbs': '副词',
    'category.phrases': '短语',

    // Word Form
    'word.add': '添加新单词',
    'word.german': '德语单词',
    'word.translation': '翻译',
    'word.example': '例句',
    'word.category': '分类',
    'word.parent': '父节点',
    'word.noParent': '无父节点（根节点）',
    // Common
    'common.cancel': '取消',
    'common.add': '添加',
    'common.delete': '删除',
    'common.deleting': '删除中...',
    'common.save': '保存',

    'word.cancel': '取消',
    'word.submit': '添加单词',

    // Word Detail
    'word.details': '单词详情',
    'word.translation.title': '翻译',
    'word.example.title': '例句',
    'word.added': '添加时间',
    'word.close': '关闭',
    'word.deleteConfirm': '确定要删除这个单词吗？',
    'word.deleteError': '删除单词失败',

    // Empty state
    'empty.title': '没有可显示的单词',
    'empty.message': '添加一些单词以在思维导图中查看！'
  }
}

// Language context and hook would be implemented in a real app
// For simplicity, we'll use a global variable
let currentLanguage = 'en'

export const setLanguage = (lang) => {
  if (translations[lang]) {
    currentLanguage = lang
  }
}

export const getTranslation = (key) => {
  // Try current language first
  const translation = translations[currentLanguage]?.[key]
  if (translation) return translation

  // Try English as fallback
  const englishTranslation = translations['en'][key]
  if (englishTranslation) return englishTranslation

  // For category keys, return the category name itself as fallback
  if (key.startsWith('category.')) {
    return key.replace('category.', '')
  }

  // Return the key itself as last resort
  return key
}

export const getAvailableLanguages = () => {
  return Object.keys(translations)
}

export const getCurrentLanguage = () => {
  return currentLanguage
}