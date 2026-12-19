import { useState } from 'react'
import SiteHeader from './components/SiteHeader.jsx'
import HomePage from './pages/HomePage.jsx'
import StripSelectionPage from './pages/StripSelectionPage.jsx'
import './styles/app.css'

function App() {
  const [currentPage, setCurrentPage] = useState('welcome')

  return (
    <div className="app-shell">
      <SiteHeader />
      {currentPage === 'welcome' ? (
        <HomePage onReady={() => setCurrentPage('strip-selection')} />
      ) : (
        <StripSelectionPage onBack={() => setCurrentPage('welcome')} />
      )}
    </div>
  )
}

export default App
