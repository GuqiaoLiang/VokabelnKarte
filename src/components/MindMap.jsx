import React, { useRef, useEffect } from 'react'
import * as d3 from 'd3'
import { useMindMapData } from '../hooks/useMindMapData'
import { useZoom } from '../hooks/useZoom'
import MindMapNode from './MindMapNode'
import MindMapLink from './MindMapLink'
import './MindMap.css'

function MindMap({ words, onWordClick, selectedCategory = 'all' }) {
  const svgRef = useRef()
  const { nodes, links, updateNodePosition } = useMindMapData(words, selectedCategory)
  const { zoomTransform } = useZoom(svgRef)

  const handleNodeDrag = (node, dx, dy, scale) => {
    updateNodePosition(node.id, dx, dy, scale)
  }

  // Debug logging
  React.useEffect(() => {
    console.log('MindMap Debug:', {
      wordsCount: words.length,
      nodesCount: nodes.length,
      linksCount: links.length,
      nodes: nodes,
      links: links
    })
  }, [words, nodes, links])

  return (
    <div className="mind-map-container">
      <svg
        ref={svgRef}
        className="mind-map"
        width="100%"
        height="100%"
      >
        <g className="mind-map-group" transform={zoomTransform}>
          {/* Render links */}
          {links.map((link, index) => (
            <MindMapLink
              key={`link-${index}`}
              link={link}
              nodes={nodes}
            />
          ))}

          {/* Render nodes */}
          {nodes.map((node) => (
            <MindMapNode
              key={`node-${node.id}`}
              node={node}
              onWordClick={onWordClick}
              zoomTransform={zoomTransform}
              onNodeDrag={handleNodeDrag}
            />
          ))}
        </g>
      </svg>
      {words.length === 0 && (
        <div className="empty-state" style={{ opacity: 0.5 }}>
          <p>Add words to see the mind map</p>
        </div>
      )}
      <div className="help-text" style={{
        position: 'absolute',
        bottom: '10px',
        right: '10px',
        fontSize: '12px',
        color: 'var(--text-light)',
        opacity: 0.7
      }}>
        Press Space to center view
      </div>
    </div>
  )
}

export default MindMap