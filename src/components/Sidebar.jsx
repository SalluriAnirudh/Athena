import { useState } from 'react'
import { ChevronDown, ChevronRight, Bot, Database, Settings, DollarSign, Building } from 'lucide-react'
import './Sidebar.css'

const Sidebar = () => {
  const [expandedSections, setExpandedSections] = useState({
    llms: true,
    agent: true,
    tools: true
  })

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const toolCategories = [
    { name: 'Custom-RAG', icon: Database },
    { name: 'genIeAI Tools', icon: Bot },
    { name: 'Office 365', icon: Building },
    { name: 'DB Tools', icon: Database },
    { name: 'FinanceTools', icon: DollarSign }
  ]

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>Object Library</h3>
      </div>
      
      <div className="sidebar-content">
        {/* LLMs Section */}
        <div className="sidebar-section">
          <div 
            className="section-header"
            onClick={() => toggleSection('llms')}
          >
            {expandedSections.llms ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            <span>LLMs</span>
          </div>
          {expandedSections.llms && (
            <div className="section-content">
              <div className="sidebar-item">
                <Bot size={16} />
                <span>GPT-4</span>
              </div>
              <div className="sidebar-item">
                <Bot size={16} />
                <span>Claude</span>
              </div>
              <div className="sidebar-item">
                <Bot size={16} />
                <span>Gemini</span>
              </div>
            </div>
          )}
        </div>

        {/* Agent Section */}
        <div className="sidebar-section">
          <div 
            className="section-header"
            onClick={() => toggleSection('agent')}
          >
            {expandedSections.agent ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            <span>Agent</span>
          </div>
          {expandedSections.agent && (
            <div className="section-content">
              <div className="sidebar-item draggable" draggable>
                <Bot size={16} />
                <span>Agent Node</span>
              </div>
            </div>
          )}
        </div>

        {/* Tools Section */}
        <div className="sidebar-section">
          <div 
            className="section-header"
            onClick={() => toggleSection('tools')}
          >
            {expandedSections.tools ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            <span>Tools</span>
          </div>
          {expandedSections.tools && (
            <div className="section-content">
              {toolCategories.map(tool => (
                <div key={tool.name} className="sidebar-item draggable" draggable>
                  <tool.icon size={16} />
                  <span>{tool.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Sidebar
