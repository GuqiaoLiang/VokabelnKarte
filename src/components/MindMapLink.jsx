import React from 'react'

function MindMapLink({ link, nodes }) {
  const source = nodes.find(n => n.id === link.source)
  const target = nodes.find(n => n.id === link.target)

  if (!source || !target) {
    return null
  }

  return (
    <line
      className="link"
      x1={source.x}
      y1={source.y}
      x2={target.x}
      y2={target.y}
      stroke="#ccc"
      strokeWidth={2}
    />
  )
}

export default MindMapLink