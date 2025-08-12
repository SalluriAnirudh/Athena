import { useState } from 'react'
import Sidebar from './Sidebar'
import Canvas from './Canvas'
import RightPanel from './RightPanel'
import TopNavigation from './TopNavigation'
import './MainLayout.css'

const MainLayout = ({ activeTab = 'agents-flow' }) => {
  const [selectedAgent, setSelectedAgent] = useState(null)
  const [nodes, setNodes] = useState([])

  return (
    <div className="main-layout">
      <TopNavigation activeTab={activeTab} />
      <div className="layout-content">
        <Sidebar />
        <Canvas 
          nodes={nodes} 
          setNodes={setNodes}
          onNodeSelect={setSelectedAgent}
        />
        <RightPanel 
          selectedAgent={selectedAgent}
          onAgentUpdate={setSelectedAgent}
        />
      </div>
    </div>
  )
}

export default MainLayout
