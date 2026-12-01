import React, { useState, useEffect } from 'react'
import { NavLink, useRouter } from '../router'
import ScrollReveal from '../components/ScrollReveal'

// Batik image assets
import batikCendrawasih  from '../assets/batik-cendrawasih.jpg'
import batikCendrawasih2 from '../assets/batik-cendrawasih2.jpg'
import batikTifa         from '../assets/batik-tifa.jpg'
import batikAsmat        from '../assets/batik-asmat.jpg'
import batikKomoro       from '../assets/batik-komoro.jpg'

import hiasan1   from '../assets/hiasan1.png'
import hiasan2   from '../assets/hiasan2.png'
import hiasan3   from '../assets/hiasan3.png'
import nokenImg  from '../assets/noken.png'
import tifaImg   from '../assets/tifa.png'
import mahkota   from '../assets/mahkota.png'
import groupMascot from '../assets/group.png'

const PF  = { fontFamily: "'Playfair Display', Georgia, serif" }
const INT = { fontFamily: "'Inter', system-ui, sans-serif" }

const allBatik = [
  {
    id: 'cendrawasih-1',
    category: 'Cendrawasih',
    img: batikCendrawasih,
    name: 'Batik Motif Cendrawasih',
    subtitle: 'Dengan Rumah Adat',
    desc: 'Extracting the colors of the earth from roots and bark to create timeless, sustainable hues.',
  },
  {
    id: 'cendrawasih-2',
    category: 'Cendrawasih',
    img: batikCendrawasih2,
    name: 'Batik Motif Cendrawasih 2',
    subtitle: 'Koleksi Terbaru',
    desc: 'Warna alam yang diekstrak untuk menciptakan palet warna lestari tak lekang oleh waktu.',
  },
  {
    id: 'tifa',
    category: 'Tifa',
    img: batikTifa,
    name: 'Batik Motif Tifa Honai',
    subtitle: 'Dengan Rumah Adat',
    desc: 'Perpaduan alat musik tradisional Tifa dengan kemegahan rumah adat Honai Papua.',
  },
  {
    id: 'asmat',
    category: 'Asmat',
    img: batikAsmat,
    name: 'Batik Motif Asmat',
    subtitle: 'Pola Suku Asmat',
    desc: 'Terinspirasi dari ukiran kayu suku Asmat yang memiliki nilai magis dan spiritual.',
  },
  {
    id: 'komoro',
    category: 'Komoro',
    img: batikKomoro,
    name: 'Batik Motif Komoro',
    subtitle: 'Kearifan Lokal',
    desc: 'Motif yang melambangkan kebersamaan dan kekayaan alam wilayah pesisir Papua.',
  },
]

const filters = ['Semua', 'Cendrawasih', 'Asmat', 'Tifa', 'Komoro']

const BatikCollectionPage = () => {
  const [activeFilter, setActiveFilter] = useState('Semua')
  const [hoveredCard, setHoveredCard]   = useState(null)
  const [scrolled, setScrolled]         = useState(false)
  const { navigate } = useRouter()

  // Scroll ke atas saat halaman dibuka
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const displayed = activeFilter === 'Semua'
    ? allBatik
    : allBatik.filter(b => b.category === activeFilter)

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFF8F0' }}>

      {/* ─────────── NAVBAR ─────────── */}
      <nav style={{
        ...INT,
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        backgroundColor: scrolled ? 'rgba(250,243,232,0.97)' : 'rgba(250,243,232,0.92)',
        backdropFilter: 'blur(10px)',
        borderBottom: scrolled ? '1px solid rgba(201,162,39,0.25)' : '1px solid transparent',
        transition: 'all 0.3s ease',
        boxShadow: scrolled ? '0 2px 20px rgba(92,61,30,0.08)' : 'none',
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem', height: '68px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <NavLink to="/" style={{ ...PF, fontSize: '1.5rem', fontWeight: 700, color: '#5C3D1E', textDecoration: 'none' }}>
            Nayowa
          </NavLink>

          {/* Nav Links */}
          <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
            <NavLink to="/" className="nav-link" style={{ ...INT, fontSize: '0.875rem', fontWeight: 500, color: 'rgba(92,61,30,0.65)', textDecoration: 'none' }}>Home</NavLink>
            <NavLink to="/batik-collection" className="nav-link active" style={{ ...INT, fontSize: '0.875rem', fontWeight: 500, color: '#5C3D1E', textDecoration: 'none' }}>Batik Collection</NavLink>
            <NavLink to="/#culture-hub" className="nav-link" style={{ ...INT, fontSize: '0.875rem', fontWeight: 500, color: 'rgba(92,61,30,0.65)', textDecoration: 'none' }}>Culture Hub</NavLink>
          </div>

          {/* Try AR */}
          <button
            id="try-ar-collection-nav"
            onClick={() => navigate('/try-on')}
            style={{ ...INT, backgroundColor: '#5C3D1E', color: '#FAF3E8', border: 'none', borderRadius: '9999px', padding: '0.625rem 1.5rem', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', transition: 'background 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#3D2610'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#5C3D1E'}
          >
            Try AR
          </button>
        </div>
      </nav>

      {/* ─────────── HERO PHOTO (seperti screenshot) ─────────── */}
      <div style={{
        position: 'relative',
        height: '60vh',
        minHeight: '420px',
        overflow: 'hidden',
        marginTop: '68px',
      }}>
        {/* Background photo */}
        <img
          src="/papua-bg.png"
          alt="Papua Cultural Background"
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 30%',
          }}
        />
        {/* Dark overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(20, 10, 4, 0.55)',
        }} />
        {/* Gradient bottom fade */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, transparent 30%, rgba(10,5,2,0.75) 100%)',
          pointerEvents: 'none',
        }} />

        {/* Hero text centered */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column', textAlign: 'center',
          padding: '0 2rem', zIndex: 2,
        }}>
          <h1 style={{
            ...PF,
            fontSize: 'clamp(2rem, 5vw, 3.8rem)',
            fontWeight: 700,
            color: 'rgba(255,248,240,0.85)',
            lineHeight: 1.2,
            textShadow: '0 2px 20px rgba(0,0,0,0.4)',
            maxWidth: '700px',
          }}>
            The Living Philosophy of<br/>Papua Cultural.
          </h1>
        </div>
      </div>

      {/* ─────────── MENGENAL BUDAYA PAPUA ─────────── */}
      <section style={{
        backgroundColor: '#FFF8F4',
        padding: '5rem 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          maxWidth: '1100px', margin: '0 auto',
          padding: '0 2.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '4rem',
        }}>
          {/* Teks kiri */}
          <div style={{ flex: 1 }}>
            <h2 style={{
              ...PF,
              fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
              fontWeight: 700,
              color: '#2D1A06',
              marginBottom: '1.5rem',
              lineHeight: 1.2,
            }}>
              Mengenal Budaya Papua
            </h2>
            <p style={{
              ...INT, fontSize: '0.9rem',
              color: 'rgba(61,38,16,0.75)',
              lineHeight: 1.85,
              marginBottom: '1.5rem',
            }}>
              Papua, mutiara di ufuk timur Indonesia, menyimpan pesona budaya yang
              begitu kaya dan terjalin erat dengan keagungan alamnya. Ragam warisan
              ini dapat dilihat dari keunikan tradisi bakar batu yang menjadi wujud
              syukur, mahakarya ukiran kayu Suku Asmat yang diakui dunia, hingga
              arsitektur rumah adat Honai yang sarat akan kehangatan.
            </p>
            <p style={{
              ...INT, fontSize: '0.9rem',
              color: 'rgba(61,38,16,0.75)',
              lineHeight: 1.85,
            }}>
              Pesona tersebut semakin hidup melalui tabuhan tifa yang menggema dan
              tarian penuh semangat seperti Tari Sajojo yang mencerminkan harmoni
              masyarakat setempat. Menjelajahi budaya Papua bukan sekadar
              menyaksikan keindahan tradisi, melainkan sebuah perjalanan untuk
              menyelami filosofi mendalam tentang manusia yang hidup selaras dengan
              alam dan menjunjung tinggi kebersamaan.
            </p>
          </div>

          {/* Gambar maskot kanan */}
          <div style={{
            flexShrink: 0,
            width: '340px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}>
            <img
              src={groupMascot}
              alt="Maskot Papua"
              style={{
                width: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 12px 30px rgba(92,61,30,0.18))',
              }}
            />
          </div>
        </div>
      </section>


      {/* ─────────── MAIN CONTENT ─────────── */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '3.5rem 2.5rem 6rem' }}>

        {/* Ornament divider */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
          <div style={{ height: '1px', width: '80px', background: 'linear-gradient(to right, transparent, #C9A227)' }} />
          <img src={nokenImg} alt="" style={{ width: '34px', opacity: 0.7 }} />
          <div style={{ height: '1px', width: '80px', background: 'linear-gradient(to left, transparent, #C9A227)' }} />
        </div>

        {/* ─── Filter Tabs ─── */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.625rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {filters.map(f => {
            const isActive = activeFilter === f
            return (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{
                  ...INT,
                  fontSize: '0.82rem', fontWeight: 500,
                  padding: '0.5rem 1.35rem',
                  borderRadius: '9999px',
                  border: isActive ? '1.5px solid #5C3D1E' : '1.5px solid rgba(92,61,30,0.2)',
                  backgroundColor: isActive ? '#5C3D1E' : 'transparent',
                  color: isActive ? '#FFF8F0' : 'rgba(92,61,30,0.7)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.borderColor = '#5C3D1E'; e.currentTarget.style.color = '#5C3D1E' } }}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.borderColor = 'rgba(92,61,30,0.2)'; e.currentTarget.style.color = 'rgba(92,61,30,0.7)' } }}
              >
                {f}
              </button>
            )
          })}
        </div>

        {/* ─── Card Count ─── */}
        <p style={{ ...INT, fontSize: '0.82rem', color: 'rgba(92,61,30,0.5)', marginBottom: '1.75rem', textAlign: 'center' }}>
          Menampilkan <strong style={{ color: '#5C3D1E' }}>{displayed.length}</strong> motif batik
        </p>

        {/* ─── Cards Grid ─── */}
        <div className="batik-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '2rem',
        }}>
          {displayed.map((batik, i) => (
            <ScrollReveal key={batik.id} animation="reveal-up" delay={i * 0.08}>
              <div
                id={`card-${batik.id}`}
                onMouseEnter={() => setHoveredCard(batik.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  backgroundColor: '#fff',
                  borderRadius: '1.25rem',
                  overflow: 'hidden',
                  boxShadow: hoveredCard === batik.id
                    ? '0 20px 50px rgba(92,61,30,0.18)'
                    : '0 4px 20px rgba(92,61,30,0.07)',
                  transition: 'all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1)',
                  transform: hoveredCard === batik.id ? 'translateY(-8px)' : 'translateY(0)',
                  cursor: 'pointer',
                  border: hoveredCard === batik.id ? '1px solid rgba(201,162,39,0.3)' : '1px solid rgba(92,61,30,0.06)',
                  position: 'relative',
                }}
              >
                {/* Tag badge */}
                <div style={{
                  position: 'absolute', top: '14px', left: '14px', zIndex: 3,
                  backgroundColor: batik.tagColor,
                  color: '#fff', borderRadius: '9999px',
                  padding: '0.25rem 0.75rem',
                  fontSize: '0.7rem', fontWeight: 700,
                  ...INT, letterSpacing: '0.05em',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                }}>
                  {batik.tag}
                </div>

                {/* Image */}
                <div style={{ position: 'relative', overflow: 'hidden', height: '220px' }}>
                  <img
                    src={batik.img}
                    alt={batik.name}
                    style={{
                      width: '100%', height: '100%', objectFit: 'cover',
                      transition: 'transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)',
                      transform: hoveredCard === batik.id ? 'scale(1.08)' : 'scale(1)',
                      display: 'block',
                    }}
                  />
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: hoveredCard === batik.id
                      ? 'linear-gradient(to bottom, rgba(0,0,0,0.04), rgba(92,61,30,0.22))'
                      : 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.04))',
                    transition: 'background 0.35s ease',
                    pointerEvents: 'none',
                  }} />

                  {/* Hover action pill */}
                  <div style={{
                    position: 'absolute', bottom: '12px', left: '50%',
                    transform: hoveredCard === batik.id ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(10px)',
                    opacity: hoveredCard === batik.id ? 1 : 0,
                    transition: 'all 0.3s ease',
                    backgroundColor: 'rgba(250,243,232,0.95)',
                    backdropFilter: 'blur(8px)',
                    borderRadius: '9999px',
                    padding: '0.45rem 1.25rem',
                    fontSize: '0.78rem', fontWeight: 600, color: '#5C3D1E',
                    ...INT, whiteSpace: 'nowrap',
                    border: '1px solid rgba(201,162,39,0.4)',
                    boxShadow: '0 4px 16px rgba(92,61,30,0.12)',
                  }}>
                    Lihat Detail →
                  </div>
                </div>

                {/* Card body */}
                <div style={{ padding: '1.25rem 1.35rem 1.5rem' }}>
                  <h3 style={{ ...PF, fontSize: '1.05rem', fontWeight: 700, color: '#3D2610', marginBottom: '0.15rem', lineHeight: 1.3 }}>
                    {batik.name}
                  </h3>
                  <p style={{ ...PF, fontSize: '0.82rem', fontWeight: 400, color: '#C9A227', marginBottom: '0.7rem', fontStyle: 'italic' }}>
                    {batik.subtitle}
                  </p>
                  <p style={{ ...INT, fontSize: '0.82rem', color: 'rgba(92,61,30,0.65)', lineHeight: 1.65, marginBottom: '1.1rem' }}>
                    {batik.desc}
                  </p>

                  {/* CTA */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                    <button
                      style={{
                        ...INT, fontSize: '0.78rem', fontWeight: 600,
                        padding: '0.5rem 1.1rem', borderRadius: '9999px',
                        border: '1.5px solid #5C3D1E',
                        backgroundColor: 'transparent',
                        color: '#5C3D1E', cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#5C3D1E'; e.currentTarget.style.color = '#FFF8F0' }}
                      onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#5C3D1E' }}
                    >
                      Beli Sekarang
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Empty state */}
        {displayed.length === 0 && (
          <div style={{ textAlign: 'center', padding: '5rem 0' }}>
            <img src={nokenImg} alt="" style={{ width: '60px', opacity: 0.3, marginBottom: '1.5rem' }} />
            <p style={{ ...INT, fontSize: '1rem', color: 'rgba(92,61,30,0.45)' }}>Belum ada motif untuk kategori ini.</p>
          </div>
        )}

        {/* ─── Bottom CTA strip ─── */}
        <div style={{
          marginTop: '5rem',
          background: 'linear-gradient(135deg, #5C3D1E 0%, #3D2610 60%, #5C3D1E 100%)',
          borderRadius: '1.5rem',
          padding: '3rem 3.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '2rem',
          position: 'relative',
          overflow: 'hidden',
          flexWrap: 'wrap',
        }}>
          {/* decorative circles */}
          <div style={{ position: 'absolute', right: '-60px', top: '-60px', width: '260px', height: '260px', background: 'rgba(201,162,39,0.08)', borderRadius: '50%', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', left: '40%', bottom: '-80px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.04)', borderRadius: '50%', pointerEvents: 'none' }} />

          {/* decorative images */}
          <img src={tifaImg} alt="" style={{ position: 'absolute', right: '220px', bottom: '0', height: '120px', opacity: 0.18, pointerEvents: 'none', userSelect: 'none' }} />
          <img src={mahkota} alt="" style={{ position: 'absolute', right: '80px', bottom: '0', height: '110px', opacity: 0.22, pointerEvents: 'none', userSelect: 'none' }} />

          <div style={{ position: 'relative', zIndex: 2 }}>
            <p style={{ ...INT, fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.18em', color: '#C9A227', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Teknologi AR
            </p>
            <h3 style={{ ...PF, fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 700, color: '#FFF8F0', lineHeight: 1.25 }}>
              Coba Batik Papua <br />di Dirimu Sendiri
            </h3>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', position: 'relative', zIndex: 2 }}>
            <button
              id="try-ar-strip-btn"
              onClick={() => navigate('/try-on')}
              style={{
                ...INT, fontSize: '0.875rem', fontWeight: 600,
                padding: '0.85rem 2rem', borderRadius: '9999px',
                backgroundColor: '#C9A227', color: '#2D1A06',
                border: 'none', cursor: 'pointer',
                transition: 'all 0.25s ease',
                boxShadow: '0 4px 20px rgba(201,162,39,0.35)',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(201,162,39,0.45)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(201,162,39,0.35)' }}
            >
              Try AR ✦
            </button>
            <NavLink
              to="/"
              style={{
                ...INT, fontSize: '0.875rem', fontWeight: 600,
                padding: '0.85rem 2rem', borderRadius: '9999px',
                backgroundColor: 'transparent',
                color: '#FFF8F0',
                border: '1.5px solid rgba(255,255,255,0.35)',
                cursor: 'pointer',
                textDecoration: 'none',
                display: 'inline-block',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.7)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; e.currentTarget.style.backgroundColor = 'transparent' }}
            >
              ← Kembali ke Home
            </NavLink>
          </div>
        </div>

      </main>

      {/* ─────────── MINI FOOTER ─────────── */}
      <footer style={{
        borderTop: '1px solid rgba(201,162,39,0.2)',
        backgroundColor: '#FFF1E6',
        padding: '2rem 2.5rem',
        textAlign: 'center',
      }}>
        <p style={{ ...PF, fontSize: '1.25rem', fontWeight: 700, color: '#5C3D1E', marginBottom: '0.25rem' }}>Nayowa</p>
        <p style={{ ...INT, fontSize: '0.8rem', color: 'rgba(92,61,30,0.5)' }}>
          © 2025 Nayowa · Merayakan Warisan Budaya Papua
        </p>
      </footer>
    </div>
  )
}

export default BatikCollectionPage
