import { useState, useEffect } from 'react'
import * as d3 from 'd3'

export const useZoom = (svgRef) => {
  const [zoomTransform, setZoomTransform] = useState(d3.zoomIdentity)

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)

    // Set up zoom behavior
    const zoom = d3.zoom()
      .scaleExtent([0.1, 4])
      .on("zoom", (event) => {
        setZoomTransform(event.transform)
      })

    svg.call(zoom)

    // Set initial zoom state
    svg.call(zoom.transform, zoomTransform)

    // Add keyboard event listener for spacebar
    const handleKeyDown = (event) => {
      if (event.code === 'Space' && !event.target.matches('input, textarea, select')) {
        event.preventDefault()
        // Reset to center with root node in view
        const resetTransform = d3.zoomIdentity
          .translate(400, 300) // Center of default 800x600 view
          .scale(1)
        svg.call(zoom.transform, resetTransform)
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      svg.on(".zoom", null)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [svgRef])

  return {
    zoomTransform,
    setZoomTransform
  }
}