import { useState, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

export const useMindMapData = (words, selectedCategory = 'all') => {
  const { t } = useLanguage()
  const [nodes, setNodes] = useState([])
  const [links, setLinks] = useState([])

  useEffect(() => {
    if (!words.length) return

    const width = 800 // Default width, will be overridden by actual container
    const height = 600 // Default height, will be overridden by actual container
    const margin = { top: 50, right: 50, bottom: 50, left: 50 }

    // Group words by category
    const categories = [...new Set(words.map(word => word.category))]

    // Determine root node name based on selected category
    let rootName = "Vocabulary"
    if (selectedCategory !== 'all' && categories.includes(selectedCategory)) {
      const translatedName = t(`category.${selectedCategory}`)
      rootName = translatedName !== `category.${selectedCategory}` ? translatedName : selectedCategory
    } else if (categories.length === 1) {
      const translatedName = t(`category.${categories[0]}`)
      rootName = translatedName !== `category.${categories[0]}` ? translatedName : categories[0]
    }

    // Create nodes for categories and words
    const initialNodes = [
      {
        id: "root",
        type: "root",
        name: rootName,
        x: width / 2,
        y: margin.top,
        fixed: true
      }
    ]

    categories.forEach((category, index) => {
      const angle = (index / categories.length) * 2 * Math.PI
      const radius = 150
      const x = width / 2 + radius * Math.cos(angle)
      const y = height / 2 + radius * Math.sin(angle)

      const translatedName = t(`category.${category}`)
      const displayName = translatedName !== `category.${category}` ? translatedName : category

      initialNodes.push({
        id: category,
        type: "category",
        name: displayName,
        x,
        y
      })
    })

    // Add word nodes with hierarchical relationships
    words.forEach((word, index) => {
      let x, y

      if (word.parent_id) {
        // Child word - position relative to parent
        const parentNode = initialNodes.find(n => n.id === word.parent_id.toString())
        if (parentNode) {
          const parentWords = words.filter(w => w.parent_id === word.parent_id)
          const wordIndex = parentWords.indexOf(word)
          const angle = (wordIndex / parentWords.length) * 2 * Math.PI
          const radius = 60
          x = parentNode.x + radius * Math.cos(angle)
          y = parentNode.y + radius * Math.sin(angle)
        } else {
          // Fallback to category positioning if parent not found
          const categoryNode = initialNodes.find(n => n.id === word.category)
          if (categoryNode) {
            const categoryWords = words.filter(w => w.category === word.category && !w.parent_id)
            const wordIndex = categoryWords.indexOf(word)
            const angle = (wordIndex / categoryWords.length) * 2 * Math.PI
            const radius = 80
            x = categoryNode.x + radius * Math.cos(angle)
            y = categoryNode.y + radius * Math.sin(angle)
          }
        }
      } else {
        // Root word - position around category
        const categoryNode = initialNodes.find(n => n.id === word.category)
        if (categoryNode) {
          const categoryWords = words.filter(w => w.category === word.category && !w.parent_id)
          const wordIndex = categoryWords.indexOf(word)
          const angle = (wordIndex / categoryWords.length) * 2 * Math.PI
          const radius = 80
          x = categoryNode.x + radius * Math.cos(angle)
          y = categoryNode.y + radius * Math.sin(angle)
        }
      }

      if (x !== undefined && y !== undefined) {
        initialNodes.push({
          id: word.id.toString(),
          type: "word",
          name: word.word,
          wordData: word,
          x,
          y
        })
      }
    })

    // Create links
    const initialLinks = []

    // Connect root to categories
    categories.forEach(category => {
      initialLinks.push({
        source: "root",
        target: category
      })
    })

    // Connect categories to words
    words.forEach(word => {
      initialLinks.push({
        source: word.category,
        target: word.id.toString()
      })
    })

    setNodes(initialNodes)
    setLinks(initialLinks)
  }, [words, t])

  const updateNodePosition = (nodeId, dx, dy, scale) => {
    setNodes(prevNodes =>
      prevNodes.map(node => {
        if (node.id === nodeId) {
          return {
            ...node,
            x: node.x + dx / scale,
            y: node.y + dy / scale
          }
        }
        return node
      })
    )
  }

  return {
    nodes,
    links,
    updateNodePosition
  }
}