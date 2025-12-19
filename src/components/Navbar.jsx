import React from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { theme, toggle } = useTheme()
  const { logout } = useAuth()

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div style={{display:'flex', alignItems:'center', gap:12}}>
          <span className="badge">Mon Portfolio</span>
        </div>
        <div className="nav-links">
          <NavLink
            className={({ isActive }) => 'link' + (isActive ? ' active' : '')}
            to="/home"
          >
            Accueil
          </NavLink>
          <NavLink
            className={({ isActive }) => 'link' + (isActive ? ' active' : '')}
            to="/projects"
          >
            Projets
          </NavLink>
          <NavLink
            className={({ isActive }) => 'link' + (isActive ? ' active' : '')}
            to="/contact"
          >
            Contact
          </NavLink>

          <button onClick={toggle} style={{ width: 'auto' }}>
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>

          <button onClick={logout} style={{ width: 'auto' }}>
            Déconnexion
          </button>
        </div>
      </div>
    </nav>
  )
}
