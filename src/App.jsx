import SiteHeader from './components/SiteHeader.jsx'
import HomePage from './pages/HomePage.jsx'
import './styles/app.css'

function App() {
  return (
    <div className="app-shell">
      <SiteHeader />
      <HomePage />
    </div>
  )
}

export default App
