import React from 'react'
import { useRouter } from '../router'
import bgPattern from '../assets/backgorund.png'
import nayowaHero from '../assets/nayowa 1.png'
import hiasan2 from '../assets/hiasan2 2.png'
import ScrollReveal from './ScrollReveal'

const PF = { fontFamily: "'Playfair Display', Georgia, serif" }
const INT = { fontFamily: "'Inter', system-ui, sans-serif" }

const Hero = () => {
  const { navigate } = useRouter()
  return (
  <section
    id="home"
    style={{
      position: 'relative',
      minHeight: '100vh',
      overflow: 'hidden',
      backgroundColor: '#FAF3E8',
      backgroundImage: `url(${bgPattern})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}
  >
    {/* Awan dekorasi kiri atas */}
    <img
      src={hiasan2}
      alt=""
      className="cloud-animate"
      style={{ position: 'absolute', top: '64px', left: 0, width: '550px', pointerEvents: 'none' }}
    />

    {/* Content row */}
    <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 4rem', display: 'flex', alignItems: 'center', minHeight: '100vh', paddingTop: '80px', gap: '2rem' }}>

      {/* Kiri: teks */}
      <div style={{ flex: 1.3, zIndex: 10 }}>
        <ScrollReveal animation="reveal-left" delay={0.2}>
          <h1 style={{ ...PF, fontSize: 'clamp(3rem, 5.5vw, 5rem)', fontWeight: 700, color: '#5C3D1E', lineHeight: 1.12, marginBottom: '1.5rem', width: '110%' }}>
            Keunikan budaya batik di Tanah Papua
          </h1>
        </ScrollReveal>
        <ScrollReveal animation="reveal-left" delay={0.4}>
          <p style={{ ...INT, fontSize: '1.125rem', color: 'rgba(122,82,48,0.85)', lineHeight: 1.75, marginBottom: '2.5rem', maxWidth: '540px' }}>
            Eksplorasi warisan budaya melalui teknologi Augmented Reality. Rasakan
            tekstur dan filosofi setiap motif dari tanah Cendrawasih.
          </p>
        </ScrollReveal>
        <ScrollReveal animation="reveal-up" delay={0.6}>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/try-on')}
              style={{ ...INT, backgroundColor: '#5C3D1E', color: '#FAF3E8', border: 'none', borderRadius: '9999px', padding: '0.875rem 2rem', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', transition: 'all 0.25s' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#3D2610'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#5C3D1E'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              Coba Sekarang
            </button> 
            <button
              id="pelajari-budaya-btn"
              style={{ ...INT, backgroundColor: 'transparent', color: '#5C3D1E', border: '2px solid #5C3D1E', borderRadius: '9999px', padding: '0.875rem 2rem', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', transition: 'all 0.25s' }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(92,61,30,0.08)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              Pelajari Budaya
            </button>
          </div>
        </ScrollReveal>
      </div>

      {/* Kanan: maskot */}
      <div style={{ flexShrink: 0, width: '650px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', marginRight: '-4rem' }}>
        <ScrollReveal animation="reveal-right" delay={0.4}>
          <img
            src={nayowaHero}
            alt="Maskot Nayowa"
            style={{ width: '100%', maxHeight: '95vh', objectFit: 'contain', objectPosition: 'bottom' }}
          />
        </ScrollReveal>
      </div>
    </div>
  </section>
  )
}

export default Hero
