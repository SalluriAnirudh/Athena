import { Link } from 'react-router-dom'
import './TopNavigation.css'

const TopNavigation = ({ activeTab }) => {
  const tabs = [
    { id: 'rag', label: 'Rag', path: '/rag' },
    { id: 'agents', label: 'Agents', path: '/agents' },
    { id: 'agents-flow', label: 'Agents Flow', path: '/agents-flow' }
  ]

  return (
    <nav className="top-navigation">
      <div className="nav-tabs">
        {tabs.map(tab => (
          <Link
            key={tab.id}
            to={tab.path}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default TopNavigation
