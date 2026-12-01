import React from 'react'

const PF  = { fontFamily: "'Playfair Display', Georgia, serif" }
const INT = { fontFamily: "'Inter', system-ui, sans-serif" }

const Footer = () => (
  <footer style={{ ...INT, backgroundColor: '#FAF3E8', borderTop: '1px solid rgba(201,162,39,0.2)', padding: '3rem 0' }}>
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>

      {/* Logo + copyright */}
      <div>
        <p style={{ ...PF, fontSize: '1.5rem', fontWeight: 700, color: '#5C3D1E', marginBottom: '0.5rem' }}>Nayowa</p>
        <p style={{ fontSize: '0.75rem', color: 'rgba(92,61,30,0.6)', lineHeight: 1.6, maxWidth: '200px' }}>
          © 2024 Nayowa. Preserving the Spirit of Papua.
        </p>
      </div>

      {/* Links */}
      <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
        {['History', 'Artisans', 'Privacy Policy', 'Cultural Credits'].map((label) => (
          <a
            key={label}
            href={`#${label.toLowerCase().replace(' ', '-')}`}
            id={`footer-${label.toLowerCase().replace(' ', '-')}`}
            style={{ fontSize: '0.875rem', color: '#5C3D1E', textDecoration: 'underline', textUnderlineOffset: '4px', transition: 'opacity 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.6'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            {label}
          </a>
        ))}
      </div>

      {/* Social icons */}
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        {/* Globe */}
        <button id="footer-globe-btn" aria-label="Website"
          style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1.5px solid rgba(92,61,30,0.4)', backgroundColor: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#5C3D1E'; e.currentTarget.style.backgroundColor = 'rgba(92,61,30,0.08)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(92,61,30,0.4)'; e.currentTarget.style.backgroundColor = 'transparent' }}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#5C3D1E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
        </button>
        {/* Mail */}
        <button id="footer-email-btn" aria-label="Email"
          style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1.5px solid rgba(92,61,30,0.4)', backgroundColor: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#5C3D1E'; e.currentTarget.style.backgroundColor = 'rgba(92,61,30,0.08)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(92,61,30,0.4)'; e.currentTarget.style.backgroundColor = 'transparent' }}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#5C3D1E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
          </svg>
        </button>
      </div>
    </div>
  </footer>
)

export default Footer
