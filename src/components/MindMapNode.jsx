import React from 'react'

function MindMapNode({ node, onWordClick, zoomTransform, onNodeDrag }) {
  const [isFixed, setIsFixed] = React.useState(false)
  const [isDragging, setIsDragging] = React.useState(false)
  const dragStartRef = React.useRef({ x: 0, y: 0 })

  const handleMouseDown = (event) => {
    if (node.type === "root") return // 根节点不能拖动

    event.stopPropagation()
    event.preventDefault()

    setIsDragging(true)
    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY
    }
  }

  const handleMouseMove = (event) => {
    if (!isDragging) return

    const dx = event.clientX - dragStartRef.current.x
    const dy = event.clientY - dragStartRef.current.y

    // 立即更新位置，实现即时响应
    if (onNodeDrag && (Math.abs(dx) > 0 || Math.abs(dy) > 0)) {
      const scale = zoomTransform?.k || 1
      const newX = node.x + dx / scale
      const newY = node.y + dy / scale

      onNodeDrag(node.id, newX, newY)

      // 更新起始位置为当前位置
      dragStartRef.current = {
        x: event.clientX,
        y: event.clientY
      }
    }
  }

  const handleMouseUp = (event) => {
    if (isDragging) {
      setIsDragging(false)

      // 计算移动距离
      const dx = event.clientX - dragStartRef.current.x
      const dy = event.clientY - dragStartRef.current.y
      const distance = Math.sqrt(dx * dx + dy * dy)

      // 如果是轻微移动，认为是点击
      if (distance < 5 && node.type === "word" && node.wordData) {
        onWordClick(node.wordData)
        setIsFixed(!isFixed)
      }
    }
  }

  // 添加全局事件监听器
  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)

      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging])

  const handleClick = (event) => {
    // 防止拖拽后的点击事件
    if (isDragging) return

    if (node.type === "word" && node.wordData) {
      onWordClick(node.wordData)
      setIsFixed(!isFixed)
    }
  }

  const getNodeRadius = () => {
    switch(node.type) {
      case "root": return 40
      case "category": return 30
      case "word": return 20
      default: return 20
    }
  }

  const getNodeClasses = () => {
    const classes = ["node"]
    if (node.type === "word") {
      classes.push("leaf")
    }
    if (isFixed || node.type === "root") {
      classes.push("fixed")
    }
    return classes.join(" ")
  }

  const getNodeColor = () => {
    switch(node.type) {
      case "root": return "var(--british-green)"
      case "category": return "var(--cinnamon-orange)"
      case "word": return "#4CAF50"
      default: return "#999"
    }
  }

  const getFontSize = () => {
    switch(node.type) {
      case "root": return "12px"
      case "category": return "10px"
      case "word": return "8px"
      default: return "8px"
    }
  }

  const getCursor = () => {
    if (node.type === "root") return "default"
    return isDragging ? "grabbing" : "grab"
  }

  return (
    <g
      className={getNodeClasses()}
      transform={`translate(${node.x}, ${node.y})`}
      style={{
        cursor: getCursor(),
        '--delay': node.id % 5, // Random delay for staggered animations
        '--base-radius': getNodeRadius()
      }}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
    >
      <circle
        r={getNodeRadius()}
        fill={getNodeColor()}
        stroke="#fff"
        strokeWidth={2}
      />
      <text
        textAnchor="middle"
        dy={5}
        fill="white"
        fontSize={getFontSize()}
        fontWeight="bold"
      >
        {node.name}
      </text>
    </g>
  )
}

export default MindMapNode