import React from 'react'
import { NavLink } from '../router'
import bgPattern from '../assets/backgorund.png'
import batikCendrawasih  from '../assets/batik-cendrawasih.jpg'
import batikCendrawasih2 from '../assets/batik-cendrawasih2.jpg'
import batikTifa         from '../assets/batik-tifa.jpg'
import batikLarangan     from '../assets/batik-larangan.jpg'
import ScrollReveal      from './ScrollReveal'

const PF  = { fontFamily: "'Playfair Display', Georgia, serif" }
const INT = { fontFamily: "'Inter', system-ui, sans-serif" }

const MotifSection = () => (
  <section
    id="batik-collection"
    style={{
      paddingTop: '6rem',
      paddingBottom: '5rem',
      backgroundColor: '#FFF1E6',
    }}
  >
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2.5rem' }}>
      {/* Header */}
      <ScrollReveal animation="reveal-up">
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ ...PF, fontSize: '2.8rem', fontWeight: 700, color: '#5C3D1E', marginBottom: '0.375rem' }}>
            Motif Unggulan
          </h2>
          <p style={{ ...INT, fontSize: '0.875rem', color: 'rgba(122,82,48,0.7)' }}>
            Kisah dibalik setiap guratan garis dan warna.
          </p>
        </div>
      </ScrollReveal>

      {/* Flex layout that won't overflow */}
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'stretch', minHeight: '520px' }}>

        {/* Kiri besar */}
        <ScrollReveal animation="reveal-up" delay={0.2} style={{ flex: '4.5', display: 'flex' }}>
          <div id="motif-cendrawasih" className="motif-card" style={{ position: 'relative', borderRadius: '1.25rem', overflow: 'hidden', cursor: 'pointer', width: '100%', display: 'flex', flexDirection: 'column' }}>
            <img src={batikCendrawasih} alt="Burung Cendrawasih" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block', position: 'absolute', inset: 0 }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)', pointerEvents: 'none' }} />
            <div style={{ position: 'relative', marginTop: 'auto', padding: '2rem', pointerEvents: 'none', zIndex: 2 }}>
              <p style={{ ...PF, fontSize: '1.25rem', fontWeight: 600, color: '#fff', marginBottom: '0.4rem', letterSpacing: '0.02em' }}>Burung Cendrawasih</p>
              <p style={{ ...INT, fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.6 }}>Simbol kemewahan dan kebanggaan tanah Papua.</p>
            </div>
          </div>
        </ScrollReveal>

        {/* Kanan kolom */}
        <div style={{ flex: '7.5', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Ukiran Asmat atas */}
          <ScrollReveal animation="reveal-up" delay={0.4} style={{ flex: '1.2', display: 'flex' }}>
            <div id="motif-asmat" className="motif-card" style={{ position: 'relative', borderRadius: '1.25rem', overflow: 'hidden', cursor: 'pointer', width: '100%', display: 'flex', flexDirection: 'column', minHeight: '220px' }}>
              <img src={batikCendrawasih2} alt="Ukiran Asmat" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block', position: 'absolute', inset: 0 }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)', pointerEvents: 'none' }} />
              <div style={{ position: 'relative', marginTop: 'auto', padding: '1.5rem 2rem', pointerEvents: 'none', zIndex: 2 }}>
                <p style={{ ...PF, fontSize: '1.15rem', fontWeight: 600, color: '#fff', marginBottom: '0.3rem', letterSpacing: '0.02em' }}>Ukiran Asmat</p>
                <p style={{ ...INT, fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)' }}>Menceritakan hubungan manusia dengan alam semesta.</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Dua kartu kecil bawah */}
          <div style={{ flex: '1', display: 'flex', gap: '1.5rem' }}>
            <ScrollReveal animation="reveal-up" delay={0.6} style={{ flex: 1, display: 'flex' }}>
              <div id="motif-tifa" className="motif-card" style={{ position: 'relative', borderRadius: '1.25rem', overflow: 'hidden', cursor: 'pointer', width: '100%', display: 'flex', flexDirection: 'column', minHeight: '180px' }}>
                <img src={batikTifa} alt="Ritual Tifa" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block', position: 'absolute', inset: 0 }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)', pointerEvents: 'none' }} />
                <p style={{ ...PF, position: 'relative', marginTop: 'auto', padding: '1.25rem 1.5rem', fontSize: '1.05rem', fontWeight: 600, color: '#fff', letterSpacing: '0.02em', pointerEvents: 'none', zIndex: 2 }}>Ritual Tifa</p>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="reveal-up" delay={0.8} style={{ flex: 1, display: 'flex' }}>
              <div id="motif-sentani" className="motif-card" style={{ position: 'relative', borderRadius: '1.25rem', overflow: 'hidden', cursor: 'pointer', width: '100%', display: 'flex', flexDirection: 'column', minHeight: '180px' }}>
                <img src={batikLarangan} alt="Danau Sentani" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block', position: 'absolute', inset: 0 }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)', pointerEvents: 'none' }} />
                <p style={{ ...PF, position: 'relative', marginTop: 'auto', padding: '1.25rem 1.5rem', fontSize: '1.05rem', fontWeight: 600, color: '#fff', letterSpacing: '0.02em', pointerEvents: 'none', zIndex: 2 }}>Danau Sentani</p>
              </div>
            </ScrollReveal>
          </div>
        </div>

      </div>

      {/* Link ke halaman koleksi lengkap */}
      <ScrollReveal animation="reveal-up" delay={0.3}>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <NavLink
            to="/batik-collection"
            id="lihat-koleksi-motif"
            style={{
              ...INT,
              display: 'inline-block',
              padding: '0.85rem 2.5rem',
              borderRadius: '9999px',
              backgroundColor: '#5C3D1E',
              color: '#FFF8F0',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 600,
              letterSpacing: '0.02em',
              boxShadow: '0 4px 20px rgba(92,61,30,0.25)',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#3D2610'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(92,61,30,0.3)' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#5C3D1E'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(92,61,30,0.25)' }}
          >
            Lihat Semua Koleksi →
          </NavLink>
        </div>
      </ScrollReveal>

    </div>
  </section>
)

export default MotifSection
