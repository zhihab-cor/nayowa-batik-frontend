import React, { useState, useEffect, useRef } from 'react'
import hiasan1 from '../assets/hiasan1.png'
import hiasan3 from '../assets/hiasan3.png'
import cendrawasihIcon from '../assets/cendrawasih.png'
import tifaIcon from '../assets/tifa.png'
import nokenIcon from '../assets/noken.png'
import mahkotaIcon from '../assets/mahkota.png'
import screenMascot from '../assets/screen.png'
import ScrollReveal from './ScrollReveal'

const PF = { fontFamily: "'Playfair Display', Georgia, serif" }
const INT = { fontFamily: "'Inter', system-ui, sans-serif" }

const cards = [
  { id: 'char-cendrawasih', icon: cendrawasihIcon, title: 'BURUNG CENDRAWASIH', desc: 'Karakter utama sebagai burung endemik Papua, dijuluki sebagai "The Bird of Paradise".' },
  { id: 'char-tifa', icon: tifaIcon, title: 'TIFA', desc: 'Irama pemersatu budaya, sebagai lambang kehormatan yang dijaga tinggi.' },
  { id: 'char-noken', icon: nokenIcon, title: 'NOKEN', desc: 'Melambangkan tanggung jawab, amanah besar, dan identitas luhur yang dibawa ke mana pun.' },
  { id: 'char-mahkota', icon: mahkotaIcon, title: 'MAHKOTA BULU', desc: 'Melambangkan jati diri yang kokoh, serta kebanggaan membawa kehormatan Papua ke dunia.' },
]
 
const FilosofiSection = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="culture-hub" ref={sectionRef} style={{ backgroundColor: '#FFF8F4', padding: '6rem 0', position: 'relative', overflow: 'hidden' }}>

      {/* Dekorasi sudut kanan atas */}
      <div className={isVisible ? 'bloom-animate' : 'bloom-hidden'} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', transformOrigin: 'top right' }}>
        <img src={hiasan3} alt="" style={{ width: '210px', pointerEvents: 'none', transform: 'rotate(180deg)', display: 'block' }} />
      </div>

      {/* Dekorasi sudut kiri bawah */}
      <div className={isVisible ? 'bloom-animate' : 'bloom-hidden'} style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', transformOrigin: 'bottom left' }}>
        <img src={hiasan3} alt="" style={{ width: '210px', pointerEvents: 'none', display: 'block' }} />
      </div>

      <div style={{ maxWidth: '1150px', margin: '0 auto', padding: '0 2.5rem', position: 'relative', zIndex: 10 }}>

        {/* ─── BAGIAN 1: Filosofi Nama ─── */}
        <ScrollReveal animation="reveal-up">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ ...PF, fontSize: '2.8rem', fontWeight: 700, color: '#5C3D1E', marginBottom: '1rem' }}>
              Filosofi Maskot Nayowa
            </h2>
            <div style={{ width: '80px', height: '2px', backgroundColor: '#5C3D1E', margin: '0 auto' }} />
          </div>
        </ScrollReveal>

        {/* Card Filosofi */}
        <ScrollReveal animation="reveal-up" delay={0.2}>
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '1rem', padding: '2.5rem 3rem', boxShadow: '0 4px 24px rgba(92,61,30,0.06)', marginBottom: '5rem', border: '1px solid rgba(217,201,168,0.3)', borderLeft: '4px solid #C9A227' }}>
            <p style={{ ...INT, fontSize: '0.90rem', fontWeight: 700, color: '#C9A227', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Filosofi Nama "Nayowa"
            </p>
            <p style={{ ...INT, fontSize: '0.9rem', color: 'rgba(92,61,30,0.8)', lineHeight: 1.8 }}>
              Nayowa diambil dari gabungan bahasa asli suku-suku Papua. "Nayak" dalam bahasa suku Dani artinya adalah
              teman, sedangkan "Wow" dalam suku Asmat mengartikan sebuah seni, dan akhiran "Wa" adalah sapaan akrab suku Dani.
            </p>
            <div style={{ display: 'inline-block', marginTop: '1.5rem', backgroundColor: '#F6EFE6', borderRadius: '0.5rem', padding: '0.75rem 1.5rem', border: '1px solid rgba(201,162,39,0.2)' }}>
              <p style={{ ...INT, fontSize: '0.9rem', fontStyle: 'italic', fontWeight: 600, color: '#5C3D1E' }}>
                Nayowa: "Teman dengan jiwa seni yang hangat"
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* ─── BAGIAN 2: Filosofis Karakter ─── */}
        <ScrollReveal animation="reveal-up">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ ...PF, fontSize: '2.8rem', fontWeight: 700, color: '#5C3D1E' }}>
              Filosofis Karakter Nayowa
            </h2>
          </div>
        </ScrollReveal>

        {/* Grid 2×2 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '4rem' }}>
          {cards.map((c, index) => (
            <ScrollReveal key={c.id} animation="reveal-up" delay={0.2 * (index + 1)}>
              <div
                id={c.id}
                className="char-card"
                style={{ backgroundColor: '#F8F1E7', border: '1px solid rgba(217,201,168,0.5)', borderRadius: '1rem', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', height: '100%' }}
              >
                <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={c.icon} alt={c.title} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
                </div>
                <div>
                  <p style={{ ...INT, fontSize: '10px', fontWeight: 700, color: '#5C3D1E', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{c.title}</p>
                  <p style={{ ...INT, fontSize: '0.8rem', color: 'rgba(122,82,48,0.8)', lineHeight: 1.6 }}>{c.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Ornamen hiasan1 */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4rem' }}>
          <div className={isVisible ? 'bloom-animate-delay' : 'bloom-hidden'} style={{ transformOrigin: 'center' }}>
            <img src={hiasan1} alt="" style={{ width: '450px', opacity: 0.9, display: 'block' }} />
          </div>
        </div>

        {/* Baris bawah: maskot + makna */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
          {/* Mascot much larger */}
          <ScrollReveal animation="reveal-left" delay={0.2} style={{ flexShrink: 0, width: '350px' }}>
            <img src={screenMascot} alt="Maskot Nayowa" style={{ width: '100%', objectFit: 'contain' }} />
          </ScrollReveal>

          {/* Makna Keseluruhan Card */}
          <ScrollReveal animation="reveal-right" delay={0.4} style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: '1rem', padding: '2.5rem', border: '1px solid rgba(217,201,168,0.3)', boxShadow: '0 4px 24px rgba(92,61,30,0.06)', transform: 'translateY(-40px)' }}>
            <p style={{ ...INT, fontSize: '10px', fontWeight: 700, color: '#C9A227', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '1rem' }}>Makna Keseluruhan</p>
            <p style={{ ...INT, fontSize: '0.9rem', color: '#5C3D1E', lineHeight: 1.8, fontWeight: 600 }}>
              <strong>NAYOWA</strong> Adalah perwujudan dari Ksatria Budaya yang agung. Karakter ini merayakan
              kekayaan adat, harmoni alam, dan identitas luhur tanah Papua yang dijaga penuh dengan rasa bangga
              untuk diperkenalkan kepada dunia.
            </p>
          </ScrollReveal>
        </div>

      </div>
    </section>
  )
}

export default FilosofiSection
