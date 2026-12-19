import { useState } from 'react'
import CapturePage from './pages/CapturePage.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import FilterSelectionPage from './pages/FilterSelectionPage.jsx'
import HomePage from './pages/HomePage.jsx'
import StripSelectionPage from './pages/StripSelectionPage.jsx'
import { STRIP_DESIGNS } from './utils/stripDesigns.js'
import './styles/app.css'

function App() {
  const [currentPage, setCurrentPage] = useState('welcome')
  const [selectedFilter, setSelectedFilter] = useState('none')
  const [selectedStrip, setSelectedStrip] = useState(STRIP_DESIGNS[0])

  return (
    <div className="app-shell">
      <SiteHeader />
      {currentPage === 'welcome' ? (
        <HomePage onReady={() => setCurrentPage('strip-selection')} />
      ) : currentPage === 'strip-selection' ? (
        <StripSelectionPage
          selectedStrip={selectedStrip}
          onSelectStrip={setSelectedStrip}
          onBack={() => setCurrentPage('welcome')}
          onNext={() => setCurrentPage('filter-selection')}
        />
      ) : (
        currentPage === 'filter-selection' ? (
          <FilterSelectionPage
            selectedFilter={selectedFilter}
            onSelectFilter={setSelectedFilter}
            onBack={() => setCurrentPage('strip-selection')}
            onNext={() => setCurrentPage('capture')}
          />
        ) : (
          <CapturePage
            filter={selectedFilter}
            stripDesign={selectedStrip}
            onBack={() => setCurrentPage('filter-selection')}
          />
        )
      )}
    </div>
  )
}

export default App
