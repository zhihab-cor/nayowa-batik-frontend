import { NavLink, useRouter } from '../router'

const Footer = ({ copyrightText = '© 2026 Nayowa. Kenali batik Papua.' }) => {
  const { page, navigate } = useRouter()

  const goSection = (sectionId) => (e) => {
    e.preventDefault()
    if (page === 'home') {
      const el = document.getElementById(sectionId)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/')
      setTimeout(() => {
        const el = document.getElementById(sectionId)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 80)
    }
  }

  return (
    <footer className="w-full bg-[#f1f5ee]">
      <div className="figma-container figma-px pt-[56px] pb-[28px] flex flex-col gap-[36px] items-start">
        <div className="bg-[#3b765d] h-[4px] w-[56px] shrink-0" />

        <div className="w-full flex flex-col lg:flex-row lg:items-start lg:justify-between gap-[40px] xl:gap-[160px]">
          <div className="flex flex-col gap-[14px] items-start w-full lg:max-w-[480px]">
            <p className="font-playfair font-black text-[32px] leading-[1.2] tracking-[-0.64px] text-[#292b24]">
              Nayowa
            </p>
            <p className="text-[15px] leading-[1.65] text-[#6f5d4d]">
              Kenali cerita batik Papua dan coba motifnya lewat AR.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-[32px] lg:gap-[60px] w-full lg:max-w-[600px] leading-[1.65]">
            <div className="flex flex-col gap-[10px] items-start">
              <p className="text-[15px] text-[#292b24]">Jelajahi</p>
              <NavLink to="/" className="text-[13px] text-[#6f5d4d] hover:text-[#292b24] transition-colors">
                Beranda
              </NavLink>
              <a href="#filosofi" onClick={goSection('filosofi')} className="text-[13px] text-[#6f5d4d] hover:text-[#292b24] transition-colors">
                Filosofi Nayowa
              </a>
              <NavLink to="/batik-collection" className="text-[13px] text-[#6f5d4d] hover:text-[#292b24] transition-colors">
                Koleksi Batik Papua
              </NavLink>
            </div>

            <div className="flex flex-col gap-[10px] items-start">
              <p className="text-[15px] text-[#292b24]">Pengalaman</p>
              <NavLink to="/try-on" className="text-[13px] text-[#6f5d4d] hover:text-[#292b24] transition-colors">
                Coba AR
              </NavLink>
              <a href="#cara-mencoba" onClick={goSection('cara-mencoba')} className="text-[13px] text-[#6f5d4d] hover:text-[#292b24] transition-colors">
                Cara mencoba
              </a>
              <a href="#faq" onClick={goSection('faq')} className="text-[13px] text-[#6f5d4d] hover:text-[#292b24] transition-colors">
                Pertanyaan umum
              </a>
            </div>

            <div className="flex flex-col gap-[10px] items-start">
              <p className="text-[15px] text-[#292b24]">Tentang</p>
              <a href="#cerita-papua" onClick={goSection('cerita-papua')} className="text-[13px] text-[#6f5d4d] hover:text-[#292b24] transition-colors">
                Budaya Papua
              </a>
              <a href="#motif" onClick={goSection('motif')} className="text-[13px] text-[#6f5d4d] hover:text-[#292b24] transition-colors">
                Makna motif
              </a>
              <a href="#filosofi" onClick={goSection('filosofi')} className="text-[13px] text-[#6f5d4d] hover:text-[#292b24] transition-colors">
                Tentang Nayowa
              </a>
            </div>
          </div>
        </div>

        <div className="bg-[#d6e1d7] h-px w-full" />

        <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-[8px] font-medium text-[12px] tracking-[0.7px] leading-[1.5] text-[#6f5d4d]">
          <p>{copyrightText}</p>
          <p>Kenali motifnya, pahami ceritanya.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
