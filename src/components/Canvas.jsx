import { useRef } from 'react'
import { Bot, Database, Settings } from 'lucide-react'
import './Canvas.css'

const Canvas = ({ nodes, setNodes, onNodeSelect }) => {
  const canvasRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const canvasRect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - canvasRect.left
    const y = e.clientY - canvasRect.top

    const newNode = {
      id: Date.now(),
      type: 'agent',
      x: x - 50, // Center the node
      y: y - 25,
      title: 'Agent 1',
      subtitle: 'resume-parser'
    }

    setNodes(prev => [...prev, newNode])
  }

  const handleNodeClick = (node) => {
    onNodeSelect(node)
  }

  const getNodeIcon = (type) => {
    switch (type) {
      case 'agent':
        return Bot
      case 'database':
        return Database
      default:
        return Settings
    }
  }

  return (
    <div 
      className="canvas"
      ref={canvasRef}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="canvas-grid">
        {nodes.map(node => {
          const IconComponent = getNodeIcon(node.type)
          return (
            <div
              key={node.id}
              className="canvas-node"
              style={{
                left: node.x,
                top: node.y
              }}
              onClick={() => handleNodeClick(node)}
            >
              <div className="node-icon">
                <IconComponent size={20} />
              </div>
              <div className="node-content">
                <div className="node-title">{node.title}</div>
                <div className="node-subtitle">{node.subtitle}</div>
              </div>
            </div>
          )
        })}
        
        {/* Example nodes for demonstration */}
        {nodes.length === 0 && (
          <>
            <div
              className="canvas-node"
              style={{ left: 200, top: 150 }}
              onClick={() => handleNodeClick({ 
                id: 'example-1', 
                title: 'Agent 1', 
                subtitle: 'resume-parser',
                type: 'agent'
              })}
            >
              <div className="node-icon">
                <Bot size={20} />
              </div>
              <div className="node-content">
                <div className="node-title">Agent 1</div>
                <div className="node-subtitle">resume-parser</div>
              </div>
            </div>
            
            <div
              className="canvas-node"
              style={{ left: 400, top: 200 }}
              onClick={() => handleNodeClick({ 
                id: 'example-2', 
                title: 'DB Tool', 
                subtitle: 'data-processor',
                type: 'database'
              })}
            >
              <div className="node-icon">
                <Database size={20} />
              </div>
              <div className="node-content">
                <div className="node-title">DB Tool</div>
                <div className="node-subtitle">data-processor</div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Canvas
