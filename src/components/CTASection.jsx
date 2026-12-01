import React from 'react'
import screenMascot from '../assets/screen.png'
import ScrollReveal from './ScrollReveal'

const PF = { fontFamily: "'Playfair Display', Georgia, serif" }
const INT = { fontFamily: "'Inter', system-ui, sans-serif" }

const CTASection = () => (
  <section id="cta" style={{ backgroundColor: '#7A5230', position: 'relative', overflow: 'hidden' }}>
    {/* Kiri maskot */}
    <div style={{ position: 'absolute', top: '50%', left: '3%', transform: 'translateY(-50%)', zIndex: 5 }}>
      <ScrollReveal animation="reveal-right" delay={0.2}>
        <img src={screenMascot} alt="" style={{ width: '290px', objectFit: 'contain' }} />
      </ScrollReveal>
    </div>

    {/* Kanan maskot (flipped via CSS) */}
    <div style={{ position: 'absolute', top: '50%', right: '3%', transform: 'translateY(-50%)', zIndex: 5 }}>
      <ScrollReveal animation="reveal-left" delay={0.1}>
        <img src={screenMascot} alt="" style={{ width: '290px', objectFit: 'contain' }} />
      </ScrollReveal>
    </div>

    {/* Tengah */}
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 10, minHeight: '300px', padding: '3rem 2rem' }}>
      <ScrollReveal animation="reveal-up" delay={0.4} style={{ textAlign: 'center' }}>
        <h2 style={{ ...PF, fontSize: '3rem', fontWeight: 700, color: '#FAF3E8', marginBottom: '1rem' }}>
          Mari Lestarikan<br />Warisan Budaya
        </h2>
        <p style={{ ...INT, fontSize: '1rem', color: 'rgba(250,243,232,0.85)', marginBottom: '2.5rem' }}>
          Gunakan AR sekarang untuk melihat detail batik secara nyata.
        </p>
        <button
          style={{ ...INT, backgroundColor: '#FAF3E8', color: '#5C3D1E', border: 'none', borderRadius: '9999px', padding: '1rem 2.5rem', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.3s', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.2)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)' }}
        >
          Coba AR Sekarang
        </button>
      </ScrollReveal>
    </div>
  </section>
)

export default CTASection
