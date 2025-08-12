import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<MainLayout />} />
          <Route path="/rag" element={<MainLayout activeTab="rag" />} />
          <Route path="/agents" element={<MainLayout activeTab="agents" />} />
          <Route path="/agents-flow" element={<MainLayout activeTab="agents-flow" />} />
        </Routes>
      </div>
    </Router>
  )
}
