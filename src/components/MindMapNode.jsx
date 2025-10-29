import React from 'react'

function MindMapNode({ node, onWordClick, zoomTransform, onNodeDrag }) {
  const [isFixed, setIsFixed] = React.useState(false)

  const handleClick = () => {
    if (node.type === "word" && node.wordData) {
      onWordClick(node.wordData)
      // Toggle fixed state for leaf nodes when clicked
      if (node.type === "word") {
        setIsFixed(!isFixed)
      }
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
    return node.type === "word" ? "pointer" : "default"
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