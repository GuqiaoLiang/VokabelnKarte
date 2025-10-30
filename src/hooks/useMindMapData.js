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

    // Group words by category with strict deduplication
    const categories = [...new Set(words.map(word => word.category))]

    // Determine root node name based on selected category
    let rootName = "Vocabulary"
    if (selectedCategory !== 'all' && categories.includes(selectedCategory)) {
      rootName = t(`category.${selectedCategory}`)
    } else if (categories.length === 1) {
      rootName = t(`category.${categories[0]}`)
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

    // Create category nodes with strict deduplication
    const categorySet = new Set()
    categories.forEach((category, index) => {
      // 确保分类唯一
      if (categorySet.has(category)) {
        console.warn(`Duplicate category detected and skipped: ${category}`)
        return
      }
      categorySet.add(category)

      const angle = (index / categories.length) * 2 * Math.PI
      const radius = 150
      const x = width / 2 + radius * Math.cos(angle)
      const y = height / 2 + radius * Math.sin(angle)

      initialNodes.push({
        id: category,
        type: "category",
        name: t(`category.${category}`),
        x,
        y
      })
    })

    // Final safety check - remove any duplicate category nodes by ID
    const seenIds = new Set()
    const uniqueNodes = initialNodes.filter(node => {
      if (seenIds.has(node.id)) {
        console.warn(`Removing duplicate node with ID: ${node.id}`)
        return false
      }
      seenIds.add(node.id)
      return true
    })

    if (uniqueNodes.length !== initialNodes.length) {
      console.log(`Removed ${initialNodes.length - uniqueNodes.length} duplicate nodes`)
    }

    // Add word nodes with hierarchical relationships and deduplication
    const wordSet = new Set() // 哈希表用于去重

    words.forEach((word) => {
      // 检查单词是否已经存在
      const wordKey = `${word.word}-${word.category}`
      if (wordSet.has(wordKey)) {
        console.warn(`Duplicate word detected and skipped: ${word.word} in category ${word.category}`)
        return // 跳过重复单词
      }
      wordSet.add(wordKey)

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

    categories.forEach(category => {
      initialLinks.push({
        source: "root",
        target: category
      })
    })

    words.forEach(word => {
      initialLinks.push({
        source: word.category,
        target: word.id.toString()
      })
      if (word.parent_id) {
        initialLinks.push({
          source: word.parent_id.toString(),
          target: word.id.toString()
        })
      }
    })

    // ✅ 使用完整节点数组
    setNodes(initialNodes)
    setLinks(initialLinks)
  }

  )
}