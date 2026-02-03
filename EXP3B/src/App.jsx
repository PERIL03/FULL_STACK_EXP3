import './App.css'
import { useState } from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from 'react-router-dom'
import Home from './pages/Home'
import Procedure from './pages/Procedure'
import Resources from './pages/Resources'
import NavBar from './components/NavBar'

function App() {
  const [open, setOpen] = useState(false)

  return (
    <Router>
      <div id="app-root">
        <main className="container">
          <header className="app-header">
            <div className="title-area">
              <h1>Experiment-3: Multi-Page SPA Using Routing</h1>
              <button
                className={`menu-btn ${open ? 'open' : ''}`}
                aria-expanded={open}
                aria-label="Toggle navigation"
                onClick={() => setOpen((v) => !v)}
              >
                <span />
                <span />
                <span />
              </button>
            </div>

            <NavBar open={open} onClose={() => setOpen(false)} />

          </header>

          <a href="#main-content" className="skip-link">Skip to content</a>

          <section className="card">
            <RouteContent />
          </section>

          <p className="notes">Use the links above to navigate between pages without a full reload.</p>
        </main>
      </div>
    </Router>
  )
}

export default App

function RouteContent(){
  const loc = useLocation()
  return (
    <div className="route-wrap" key={loc.pathname} id="main-content">
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/procedure" element={<Procedure/>} />
        <Route path="/resources" element={<Resources/>} />
      </Routes>
    </div>
  )
}
