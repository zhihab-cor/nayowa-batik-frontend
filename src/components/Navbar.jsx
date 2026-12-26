import { useState, useEffect } from 'react'
import { NavLink, useRouter } from '../router'

const Navbar = () => {
  const { page, navigate } = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)

  const isHome = page === 'home'
  const isCollection = page === 'batik-collection'

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const handleNavFilosofi = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    if (isHome) {
      const el = document.getElementById('filosofi')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/')
      setTimeout(() => {
        const el = document.getElementById('filosofi')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 80)
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-[#fafbf7] border-b border-transparent">
      <div className="figma-container figma-px h-[78px] flex items-center justify-between py-[16px]">
        <NavLink
          to="/"
          onClick={() => setMenuOpen(false)}
          className="font-playfair font-black text-[30px] leading-[1.2] tracking-[-0.6px] text-[#292b24] whitespace-nowrap shrink-0"
        >
          Nayowa
        </NavLink>

        <nav aria-label="Navigasi utama" className="figma-nav-links">
          <NavLink
            to="/"
            className={`px-[8px] py-[4px] text-[15px] leading-[1.65] whitespace-nowrap transition-colors ${
              isHome
                ? 'border-b-2 border-[#292b24] text-[#292b24]'
                : 'text-[#6f5d4d] hover:text-[#292b24]'
            }`}
          >
            Beranda
          </NavLink>
          <a
            href="#filosofi"
            onClick={handleNavFilosofi}
            className="px-[8px] py-[4px] text-[15px] leading-[1.65] text-[#6f5d4d] hover:text-[#292b24] whitespace-nowrap transition-colors"
          >
            Filosofi Nayowa
          </a>
          <NavLink
            to="/batik-collection"
            className={`px-[8px] py-[4px] text-[15px] leading-[1.65] whitespace-nowrap transition-colors ${
              isCollection
                ? 'border-b-2 border-[#292b24] text-[#292b24]'
                : 'text-[#6f5d4d] hover:text-[#292b24]'
            }`}
          >
            Koleksi Batik Papua
          </NavLink>
        </nav>

        <NavLink
          to="/try-on"
          className="figma-nav-cta btn-tactile bg-[#28604b] hover:bg-[#1f4f3d] text-white text-[15px] leading-[1.65] px-[24px] py-[14px] rounded-[13px] whitespace-nowrap shrink-0 flex items-center justify-center"
        >
          Coba AR
        </NavLink>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={menuOpen}
          className="figma-nav-mobile-btn items-center gap-2 px-3 py-2 rounded-[10px] border border-[#d6e1d7] bg-white text-[#292b24] text-[14px] font-medium cursor-pointer"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </>
            )}
          </svg>
          <span>{menuOpen ? 'Tutup' : 'Menu'}</span>
        </button>
      </div>

      {menuOpen && (
        <div className="figma-mobile-drawer flex-col gap-2 px-[20px] pb-[20px] pt-[8px] border-t border-[#d6e1d7] bg-[#fafbf7] shadow-md">
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className={`py-[10px] px-[8px] text-[15px] rounded-[8px] ${
              isHome ? 'font-semibold text-[#292b24] bg-[#e7f1e8]' : 'text-[#6f5d4d]'
            }`}
          >
            Beranda
          </NavLink>
          <a
            href="#filosofi"
            onClick={handleNavFilosofi}
            className="py-[10px] px-[8px] text-[15px] text-[#6f5d4d] rounded-[8px]"
          >
            Filosofi Nayowa
          </a>
          <NavLink
            to="/batik-collection"
            onClick={() => setMenuOpen(false)}
            className={`py-[10px] px-[8px] text-[15px] rounded-[8px] ${
              isCollection ? 'font-semibold text-[#292b24] bg-[#e7f1e8]' : 'text-[#6f5d4d]'
            }`}
          >
            Koleksi Batik Papua
          </NavLink>
          <NavLink
            to="/try-on"
            onClick={() => setMenuOpen(false)}
            className="mt-2 bg-[#28604b] text-white text-[15px] font-medium py-[12px] px-[20px] rounded-[13px] text-center"
          >
            Coba AR
          </NavLink>
        </div>
      )}
    </header>
  )
}

export default Navbar
