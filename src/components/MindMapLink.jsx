import React from 'react'

function MindMapLink({ link, nodes }) {
  const source = nodes.find(n => n.id === link.source)
  const target = nodes.find(n => n.id === link.target)

  if (!source || !target) {
    return null
  }

  // 计算控制点以创建曲线
  const dx = target.x - source.x
  const dy = target.y - source.y
  const distance = Math.sqrt(dx * dx + dy * dy)

  // 控制点偏移量，根据距离调整曲线程度
  const curveStrength = Math.min(distance * 0.3, 100)

  // 计算垂直方向的控制点
  const controlX = (source.x + target.x) / 2 - dy * 0.2
  const controlY = (source.y + target.y) / 2 + dx * 0.2

  // 创建贝塞尔曲线路径
  const pathData = `M ${source.x} ${source.y} Q ${controlX} ${controlY} ${target.x} ${target.y}`

  // 根据节点类型确定线条样式
  const getLinkStyle = () => {
    if (source.type === "root" && target.type === "category") {
      return {
        stroke: "var(--british-green)",
        strokeWidth: 3,
        opacity: 0.8
      }
    } else if (source.type === "category" && target.type === "word") {
      return {
        stroke: "var(--cinnamon-orange)",
        strokeWidth: 2,
        opacity: 0.6
      }
    } else {
      return {
        stroke: "#4CAF50",
        strokeWidth: 1.5,
        opacity: 0.4
      }
    }
  }

  const linkStyle = getLinkStyle()

  return (
    <path
      className="link"
      d={pathData}
      fill="none"
      stroke={linkStyle.stroke}
      strokeWidth={linkStyle.strokeWidth}
      opacity={linkStyle.opacity}
      strokeLinecap="round"
    />
  )
}

export default MindMapLink