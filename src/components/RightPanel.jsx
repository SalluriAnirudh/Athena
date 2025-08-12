import { useState } from 'react'
import { Bot, Settings, X } from 'lucide-react'
import './RightPanel.css'

const RightPanel = ({ selectedAgent, onAgentUpdate }) => {
  const [agentConfig, setAgentConfig] = useState({
    name: 'Agent 1',
    description: 'resume-parser',
    model: 'GPT-4',
    temperature: 0.7,
    maxTokens: 1000,
    systemPrompt: 'You are a helpful AI assistant specialized in parsing resumes and extracting relevant information.'
  })

  const handleConfigChange = (field, value) => {
    setAgentConfig(prev => ({
      ...prev,
      [field]: value
    }))
  }

  if (!selectedAgent) {
    return (
      <div className="right-panel">
        <div className="panel-placeholder">
          <Bot size={48} color="#ccc" />
          <p>Select an agent to configure</p>
        </div>
      </div>
    )
  }

  return (
    <div className="right-panel">
      <div className="panel-header">
        <div className="panel-title">
          <Bot size={20} />
          <span>Agent Configuration</span>
        </div>
        <button 
          className="close-button"
          onClick={() => onAgentUpdate(null)}
        >
          <X size={16} />
        </button>
      </div>

      <div className="panel-content">
        <div className="config-section">
          <h4>Basic Information</h4>
          
          <div className="form-group">
            <label>Agent Name</label>
            <input
              type="text"
              value={agentConfig.name}
              onChange={(e) => handleConfigChange('name', e.target.value)}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              value={agentConfig.description}
              onChange={(e) => handleConfigChange('description', e.target.value)}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label>Model</label>
            <select
              value={agentConfig.model}
              onChange={(e) => handleConfigChange('model', e.target.value)}
              className="form-control"
            >
              <option value="GPT-4">GPT-4</option>
              <option value="GPT-3.5">GPT-3.5</option>
              <option value="Claude">Claude</option>
              <option value="Gemini">Gemini</option>
            </select>
          </div>
        </div>

        <div className="config-section">
          <h4>Parameters</h4>
          
          <div className="form-group">
            <label>Temperature: {agentConfig.temperature}</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={agentConfig.temperature}
              onChange={(e) => handleConfigChange('temperature', parseFloat(e.target.value))}
              className="form-range"
            />
          </div>

          <div className="form-group">
            <label>Max Tokens</label>
            <input
              type="number"
              value={agentConfig.maxTokens}
              onChange={(e) => handleConfigChange('maxTokens', parseInt(e.target.value))}
              className="form-control"
            />
          </div>
        </div>

        <div className="config-section">
          <h4>System Prompt</h4>
          
          <div className="form-group">
            <textarea
              value={agentConfig.systemPrompt}
              onChange={(e) => handleConfigChange('systemPrompt', e.target.value)}
              className="form-control textarea"
              rows="6"
              placeholder="Enter system prompt..."
            />
          </div>
        </div>

        <div className="panel-actions">
          <button className="btn btn-primary">Save Configuration</button>
          <button className="btn btn-secondary">Test Agent</button>
        </div>
      </div>
    </div>
  )
}

export default RightPanel
