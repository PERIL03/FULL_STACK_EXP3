import React from 'react'
import { NavLink } from 'react-router-dom'

export default function NavBar({ open = false, onClose }){
  return (
    <nav className={`nav-wrap ${open ? 'open' : ''}`} aria-label="Primary" aria-expanded={open}>
      <div className="nav-inner">
        <div className="brand">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="24" height="24" rx="5" fill="#2b6cb0" />
            <path d="M6 15L10 9L14 15" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="brand-text">Experiment 3</span>
        </div>
        <div className="links" aria-hidden={!open}>
          <NavLink to="/" end className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={onClose}>Overview</NavLink>
          <NavLink to="/procedure" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={onClose}>Procedure</NavLink>
          <NavLink to="/resources" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={onClose}>Resources</NavLink>
        </div>
      </div>
    </nav>
  )
}
