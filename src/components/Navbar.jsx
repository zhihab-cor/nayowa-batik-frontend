import React from 'react'
import { NavLink, useRouter } from '../router'

const PF  = { fontFamily: "'Playfair Display', Georgia, serif" }
const INT = { fontFamily: "'Inter', system-ui, sans-serif" }

const Navbar = () => {
  const { page } = useRouter()
  const isCollection = page === 'batik-collection'

  return (
    <nav style={{
      ...INT,
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      backgroundColor: 'rgba(250,243,232,0.96)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid rgba(201,162,39,0.2)',
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        padding: '0 2rem', height: '68px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <NavLink
          to="/"
          style={{ ...PF, fontSize: '1.5rem', fontWeight: 700, color: '#5C3D1E', textDecoration: 'none' }}
        >
          Nayowa
        </NavLink>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <NavLink
            to="/"
            className={`nav-link ${!isCollection ? 'active' : ''}`}
            style={{ ...INT, fontSize: '0.875rem', fontWeight: 500, color: !isCollection ? '#5C3D1E' : 'rgba(92,61,30,0.65)', textDecoration: 'none' }}
          >
            Home
          </NavLink>
          <NavLink
            to="/batik-collection"
            className={`nav-link ${isCollection ? 'active' : ''}`}
            style={{ ...INT, fontSize: '0.875rem', fontWeight: 500, color: isCollection ? '#5C3D1E' : 'rgba(92,61,30,0.65)', textDecoration: 'none' }}
          >
            Batik Collection
          </NavLink>
          <NavLink
            to="/#culture-hub"
            className="nav-link"
            style={{ ...INT, fontSize: '0.875rem', fontWeight: 500, color: 'rgba(92,61,30,0.65)', textDecoration: 'none' }}
          >
            Culture Hub
          </NavLink>
        </div>

        {/* Try AR */}
        <button
          id="try-ar-btn"
          style={{
            ...INT,
            backgroundColor: '#5C3D1E', color: '#FAF3E8',
            border: 'none', borderRadius: '9999px',
            padding: '0.625rem 1.5rem',
            fontSize: '0.875rem', fontWeight: 500,
            cursor: 'pointer', transition: 'background 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = '#3D2610'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = '#5C3D1E'}
        >
          Try AR
        </button>
      </div>
    </nav>
  )
}

export default Navbar
