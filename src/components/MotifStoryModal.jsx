import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { BATIK_CATALOG } from '../data/batikCatalog'
import { usePresence, useRetainedValue } from '../utils/useMotion'

/**
 * Ornamen sudut kuningan/emas ukir klasik khas sampul buku dongeng (Brass Filigree Corner Clasp).
 */
const BrassCornerClasp = ({ position = 'tl' }) => {
  const uid = useId()
  const posClass = {
    tl: 'top-[4px] left-[4px] rotate-0',
    tr: 'top-[4px] right-[4px] rotate-90',
    br: 'bottom-[6px] right-[4px] rotate-180',
    bl: 'bottom-[6px] left-[4px] -rotate-90',
  }[position]

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 46 46"
      className={`hidden md:block absolute w-[36px] h-[36px] pointer-events-none z-30 ${posClass}`}
      fill="none"
    >
      <defs>
        <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8e1a6" />
          <stop offset="45%" stopColor="#cfa052" />
          <stop offset="100%" stopColor="#7d581d" />
        </linearGradient>
      </defs>
      {/* Pelat sudut ukir */}
      <path
        d="M3 20 L3 9 C3 5.6 5.6 3 9 3 L20 3 L16 8 L9.5 8 C8.7 8 8 8.7 8 9.5 L8 16 Z"
        fill={`url(#${uid}-brass)`}
        stroke="#4f350d"
        strokeWidth="0.7"
      />
      {/* Sulur filigri buku dongeng */}
      <path
        d="M10 10 C15 10, 18 13, 21 17 M10 10 C10 15, 13 18, 17 21"
        stroke={`url(#${uid}-brass)`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="7.5" cy="7.5" r="1.7" fill="#fff3cf" />
      <circle cx="21" cy="5.5" r="1.1" fill="#e6be73" />
      <circle cx="5.5" cy="21" r="1.1" fill="#e6be73" />
    </svg>
  )
}

/**
 * Lengkungan atas kertas buku dongeng (gull-wing arch: melengkung naik di tengah halaman
 * dan melengkung turun masuk ke jilid tengah sehingga bentuk buku tidak kotak).
 */
const PageTopArch = ({ side = 'left' }) => {
  const uid = useId()
  const isLeft = side === 'left'
  // Lengkungan kubah buku dongeng yang jauh lebih terasa melengkung naik di tengah lembar dan turun dalam ke jilid
  const topD = isLeft
    ? 'M 0 24 Q 245 -5 500 29 L 500 31 L 0 31 Z'
    : 'M 0 29 Q 255 -5 500 24 L 500 31 L 0 31 Z'
  const rimD = isLeft
    ? 'M 0 24 Q 245 -5 500 29'
    : 'M 0 29 Q 255 -5 500 24'

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 500 30"
      preserveAspectRatio="none"
      className="fairytale-arch-top"
    >
      <defs>
        <linearGradient id={`${uid}-arch`} x1="0%" y1="0%" x2="100%" y2="0%">
          {isLeft ? (
            <>
              <stop offset="0%" stopColor="#eadcc3" />
              <stop offset="10%" stopColor="#fcf6e8" />
              <stop offset="82%" stopColor="#fbf5e7" />
              <stop offset="95%" stopColor="#ecdfc8" />
              <stop offset="100%" stopColor="#d1c0a3" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#d1c0a3" />
              <stop offset="5%" stopColor="#ecdfc8" />
              <stop offset="18%" stopColor="#fbf5e7" />
              <stop offset="90%" stopColor="#fcf6e8" />
              <stop offset="100%" stopColor="#eadcc3" />
            </>
          )}
        </linearGradient>
      </defs>
      {/* Lapisan lembaran kertas belakang di puncak lengkungan */}
      <path
        d={
          isLeft
            ? 'M 0 19 Q 245 -9 500 26 L 500 30 L 0 30 Z'
            : 'M 0 26 Q 255 -9 500 19 L 500 30 L 0 30 Z'
        }
        fill="#ccb99a"
      />
      <path
        d={
          isLeft
            ? 'M 0 21.5 Q 245 -7 500 27.5 L 500 30 L 0 30 Z'
            : 'M 0 27.5 Q 255 -7 500 21.5 L 500 30 L 0 30 Z'
        }
        fill="#dfd0b6"
      />
      <path d={topD} fill={`url(#${uid}-arch)`} />
      <path d={rimD} fill="none" stroke="#fffdf7" strokeWidth="1.4" />
    </svg>
  )
}

/**
 * Lengkungan bawah tumpukan lembaran kertas buku dongeng (menampilkan berlapis-lapis
 * halaman kertas melengkung dramatis, bukan garis bawah kotak lurus).
 */
const PageBottomSheafArch = ({ side = 'left' }) => {
  const uid = useId()
  const isLeft = side === 'left'

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 500 36"
      preserveAspectRatio="none"
      className="fairytale-arch-bottom"
    >
      <defs>
        <linearGradient id={`${uid}-bot`} x1="0%" y1="0%" x2="100%" y2="0%">
          {isLeft ? (
            <>
              <stop offset="0%" stopColor="#eadcc3" />
              <stop offset="10%" stopColor="#fcf6e8" />
              <stop offset="82%" stopColor="#fbf5e7" />
              <stop offset="95%" stopColor="#ecdfc8" />
              <stop offset="100%" stopColor="#d1c0a3" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#d1c0a3" />
              <stop offset="5%" stopColor="#ecdfc8" />
              <stop offset="18%" stopColor="#fbf5e7" />
              <stop offset="90%" stopColor="#fcf6e8" />
              <stop offset="100%" stopColor="#eadcc3" />
            </>
          )}
        </linearGradient>
      </defs>

      {/* Lapis ke-5 (paling bawah dekat kulit sampul) */}
      <path
        d={
          isLeft
            ? 'M 0 0 L 500 0 L 500 35 Q 245 12 0 32 Z'
            : 'M 0 0 L 500 0 L 500 32 Q 255 12 0 35 Z'
        }
        fill="#a79476"
      />
      {/* Lapis ke-4 */}
      <path
        d={
          isLeft
            ? 'M 0 0 L 500 0 L 500 31 Q 245 8 0 28 Z'
            : 'M 0 0 L 500 0 L 500 28 Q 255 8 0 31 Z'
        }
        fill="#c2b093"
      />
      {/* Lapis ke-3 */}
      <path
        d={
          isLeft
            ? 'M 0 0 L 500 0 L 500 27 Q 245 4 0 24 Z'
            : 'M 0 0 L 500 0 L 500 24 Q 255 4 0 27 Z'
        }
        fill="#d8c8ad"
      />
      {/* Lapis ke-2 */}
      <path
        d={
          isLeft
            ? 'M 0 0 L 500 0 L 500 22 Q 245 0 0 19 Z'
            : 'M 0 0 L 500 0 L 500 19 Q 255 0 0 22 Z'
        }
        fill="#eadec7"
      />
      {/* Lapis halaman paling atas */}
      <path
        d={
          isLeft
            ? 'M 0 0 L 500 0 L 500 17 Q 245 -5 0 14 Z'
            : 'M 0 0 L 500 0 L 500 14 Q 255 -5 0 17 Z'
        }
        fill={`url(#${uid}-bot)`}
      />
      {/* Garis tepi halaman atas */}
      <path
        d={isLeft ? 'M 0 14 Q 245 -5 500 17' : 'M 0 17 Q 255 -5 500 14'}
        fill="none"
        stroke="rgba(130, 104, 70, 0.38)"
        strokeWidth="1.2"
      />
    </svg>
  )
}

/**
 * Ornamen sulur kecil di pojok halaman dalam buku dongeng.
 */
const PageCornerFlourish = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 36 36"
    className={`w-[24px] h-[24px] text-[#b49567]/55 pointer-events-none ${className}`}
    fill="none"
  >
    <path
      d="M3 25 C3 12, 12 3, 25 3 M7 17 C11 11, 11 11, 17 7"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    <circle cx="6.5" cy="6.5" r="1.6" fill="currentColor" />
  </svg>
)

/**
 * Jarum penempel mading (pushpin / paku payung) 3D.
 */
const MadingPushPin = ({ className = '', tilt = -12, variant = 'terracotta' }) => {
  const uid = useId()
  const palette =
    variant === 'emerald'
      ? {
          topLight: '#6db396',
          topMid: '#2a6650',
          topDark: '#163a2c',
          neckLight: '#3d7f66',
          neckDark: '#133125',
          flangeMid: '#225340',
          flangeDark: '#102b20',
          highlight: '#bcead5',
        }
      : {
          topLight: '#ee7c61',
          topMid: '#c4452b',
          topDark: '#7d2412',
          neckLight: '#d8583c',
          neckDark: '#6b1d0e',
          flangeMid: '#ac3921',
          flangeDark: '#5e180b',
          highlight: '#ffb7a3',
        }

  return (
    <div
      aria-hidden="true"
      className={`mading-pin ${className}`}
      style={{ width: 42, height: 46 }}
    >
      <svg
        viewBox="0 0 52 58"
        width="42"
        height="46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: 'visible', transform: `rotate(${tilt}deg)` }}
      >
        <defs>
          <radialGradient id={`${uid}-cap`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor={palette.topLight} />
            <stop offset="52%" stopColor={palette.topMid} />
            <stop offset="100%" stopColor={palette.topDark} />
          </radialGradient>
          <linearGradient id={`${uid}-neck`} x1="16" y1="18" x2="35" y2="31" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.neckLight} />
            <stop offset="48%" stopColor={palette.topMid} />
            <stop offset="100%" stopColor={palette.neckDark} />
          </linearGradient>
          <radialGradient id={`${uid}-flange`} cx="38%" cy="32%" r="72%">
            <stop offset="0%" stopColor={palette.topLight} />
            <stop offset="55%" stopColor={palette.flangeMid} />
            <stop offset="100%" stopColor={palette.flangeDark} />
          </radialGradient>
          <linearGradient id={`${uid}-needle`} x1="24" y1="36" x2="28" y2="51" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d8dee4" />
            <stop offset="50%" stopColor="#86909a" />
            <stop offset="100%" stopColor="#3c434a" />
          </linearGradient>
        </defs>

        <ellipse
          cx="32"
          cy="47"
          rx="11.5"
          ry="5"
          transform="rotate(14 32 47)"
          fill="rgba(25, 15, 7, 0.32)"
        />
        <path d="M26 48 L37 43 L31 38 Z" fill="rgba(25, 15, 7, 0.22)" />
        <ellipse cx="26" cy="49.5" rx="2.4" ry="1.2" fill="rgba(22, 12, 5, 0.65)" />
        <path
          d="M24.2 35.5 L27.8 35.5 L26.5 49.6 C26.4 50.2 25.6 50.2 25.5 49.6 Z"
          fill={`url(#${uid}-needle)`}
        />
        <ellipse cx="26" cy="33.5" rx="12.5" ry="6.2" fill={`url(#${uid}-flange)`} />
        <ellipse
          cx="26"
          cy="32.7"
          rx="11.6"
          ry="5.2"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="0.8"
        />
        <path
          d="M19.2 17.5 C19.2 23 17.5 28.5 16.5 31.6 C19.2 34.4 32.8 34.4 35.5 31.6 C34.5 28.5 32.8 23 32.8 17.5 Z"
          fill={`url(#${uid}-neck)`}
        />
        <ellipse cx="26" cy="15.5" rx="11" ry="5.8" fill={`url(#${uid}-cap)`} />
        <ellipse
          cx="22.2"
          cy="13.6"
          rx="4.8"
          ry="1.9"
          transform="rotate(-10 22.2 13.6)"
          fill={palette.highlight}
          fillOpacity="0.65"
        />
      </svg>
    </div>
  )
}

/**
 * Ornamen pembatas judul bergaya buku dongeng.
 */
const FairytaleTitleFlourish = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 240 14"
    className="w-[175px] h-[12px] text-[#b49263]"
    fill="none"
  >
    <path
      d="M2 7 C38 3, 72 10.5, 108 7"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <path
      d="M132 7 C168 10.5, 202 3, 238 7"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <path d="M120 2.2 L124.5 7 L120 11.8 L115.5 7 Z" fill="#98452d" fillOpacity="0.82" />
    <circle cx="109" cy="7" r="1.5" fill="currentColor" />
    <circle cx="131" cy="7" r="1.5" fill="currentColor" />
  </svg>
)

const MotifStoryModal = ({ motifId, onClose, onSelectMotif, onTryMotif }) => {
  const isOpen = Boolean(motifId)
  const { mounted, entered } = usePresence(isOpen, 320)

  const currentIdx = BATIK_CATALOG.findIndex((m) => m.id === motifId)
  const activeMotif = currentIdx >= 0 ? BATIK_CATALOG[currentIdx] : null
  const retainedMotif = useRetainedValue(activeMotif, 330)

  const displayMotif = activeMotif || retainedMotif
  const displayIdx = displayMotif
    ? Math.max(0, BATIK_CATALOG.findIndex((m) => m.id === displayMotif.id))
    : 0
  const prevMotif = BATIK_CATALOG[(displayIdx - 1 + BATIK_CATALOG.length) % BATIK_CATALOG.length]
  const nextMotif = BATIK_CATALOG[(displayIdx + 1) % BATIK_CATALOG.length]

  const [turnAnim, setTurnAnim] = useState(null)
  const [curlHintDir, setCurlHintDir] = useState(null)
  const turnTimerRef = useRef(0)
  const turnCooldownRef = useRef(0)
  const wheelAccumRef = useRef(0)
  const wheelDecayTimerRef = useRef(0)
  const touchStartRef = useRef(null)
  const cradleRef = useRef(null)
  const tiltRafRef = useRef(0)

  const handleTurnPage = useCallback(
    (targetId, dir) => {
      if (!targetId || targetId === motifId) return
      const now = Date.now()
      if (now < turnCooldownRef.current) return
      turnCooldownRef.current = now + 700
      wheelAccumRef.current = 0
      setCurlHintDir(null)

      clearTimeout(turnTimerRef.current)
      setTurnAnim({ dir, key: now })
      onSelectMotif(targetId)
      turnTimerRef.current = window.setTimeout(() => {
        setTurnAnim(null)
      }, 760)
    },
    [motifId, onSelectMotif]
  )

  useEffect(() => {
    return () => {
      clearTimeout(turnTimerRef.current)
      clearTimeout(wheelDecayTimerRef.current)
      cancelAnimationFrame(tiltRafRef.current)
    }
  }, [])

  useEffect(() => {
    if (!mounted) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [mounted])

  useEffect(() => {
    if (!activeMotif) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') handleTurnPage(prevMotif.id, 'prev')
      if (e.key === 'ArrowRight') handleTurnPage(nextMotif.id, 'next')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeMotif, onClose, handleTurnPage, prevMotif.id, nextMotif.id])

  const handleMouseMove = (e) => {
    const el = cradleRef.current
    if (!el || window.innerWidth < 768) return
    const rect = el.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    cancelAnimationFrame(tiltRafRef.current)
    tiltRafRef.current = requestAnimationFrame(() => {
      if (!cradleRef.current) return
      cradleRef.current.style.setProperty('--book-tilt-y', `${(nx * 1.6).toFixed(2)}deg`)
      cradleRef.current.style.setProperty('--book-tilt-x', `${(-ny * 1.2).toFixed(2)}deg`)
    })
  }

  const handleMouseLeave = () => {
    const el = cradleRef.current
    if (!el) return
    el.style.setProperty('--book-tilt-y', '0deg')
    el.style.setProperty('--book-tilt-x', '0deg')
  }

  const handleWheel = (e) => {
    if (window.innerWidth < 768) return

    const scrollable = e.target.closest?.('[data-paper-scroll]')
    if (scrollable && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      const canScrollDown =
        e.deltaY > 0 &&
        scrollable.scrollTop + scrollable.clientHeight < scrollable.scrollHeight - 2
      const canScrollUp = e.deltaY < 0 && scrollable.scrollTop > 2
      if (canScrollDown || canScrollUp) {
        return
      }
    }

    const primaryDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    if (Math.abs(primaryDelta) < 2) return

    const now = Date.now()
    if (now < turnCooldownRef.current) {
      wheelAccumRef.current = 0
      return
    }

    wheelAccumRef.current += primaryDelta
    setCurlHintDir(wheelAccumRef.current > 0 ? 'next' : 'prev')

    clearTimeout(wheelDecayTimerRef.current)
    wheelDecayTimerRef.current = window.setTimeout(() => {
      wheelAccumRef.current = 0
      setCurlHintDir(null)
    }, 220)

    if (wheelAccumRef.current >= 54) {
      handleTurnPage(nextMotif.id, 'next')
    } else if (wheelAccumRef.current <= -54) {
      handleTurnPage(prevMotif.id, 'prev')
    }
  }

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    }
  }

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y
    touchStartRef.current = null
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0) handleTurnPage(nextMotif.id, 'next')
      else handleTurnPage(prevMotif.id, 'prev')
    }
  }

  if (!mounted || !displayMotif) return null

  const leftPageNum = displayIdx * 2 + 1
  const rightPageNum = displayIdx * 2 + 2

  return (
    <div
      className="book-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Buku filosofi motif Batik ${displayMotif.name}`}
      onClick={onClose}
      style={{
        opacity: entered ? 1 : 0,
        transition: entered
          ? 'opacity 360ms var(--ease-enter)'
          : 'opacity 280ms var(--ease-exit)',
      }}
    >
      <div aria-hidden="true" className="book-ambient-glow" />

      <div className="book-stage" onClick={(e) => e.stopPropagation()}>
        <div
          ref={cradleRef}
          className="book-tilt-cradle"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className={`fairytale-tome ${
              entered ? 'fairytale-tome--entering' : 'fairytale-tome--exiting'
            }`}
          >
            {/* Punggung jilid kulit buku dongeng yang menonjol di tengah atas & bawah */}
            <div aria-hidden="true" className="fairytale-spine-back" />

            {/* Dua lembar kertas pembuka (flyleaves) yang berkibar membuka di belakang sampul */}
            <div aria-hidden="true" className="fairytale-flyleaf fairytale-flyleaf--1" />
            <div aria-hidden="true" className="fairytale-flyleaf fairytale-flyleaf--2" />

            {/* Bayangan & lembar kertas 3D melengkung saat balik halaman / scroll */}
            {turnAnim && (
              <>
                <div
                  key={`shadow-${turnAnim.key}`}
                  aria-hidden="true"
                  className={`book-turn-shadow ${
                    turnAnim.dir === 'next'
                      ? 'book-turn-shadow--next'
                      : 'book-turn-shadow--prev'
                  }`}
                />
                <div
                  key={`leaf-${turnAnim.key}`}
                  aria-hidden="true"
                  className={`book-turn-leaf ${
                    turnAnim.dir === 'next'
                      ? 'book-turn-leaf--next'
                      : 'book-turn-leaf--prev'
                  }`}
                >
                  <div className="book-turn-leaf__face book-turn-leaf__front">
                    <div className="book-turn-leaf__lines">
                      <span style={{ width: '58%' }} />
                      <span style={{ width: '88%' }} />
                      <span style={{ width: '82%' }} />
                      <span style={{ width: '74%' }} />
                      <span style={{ width: '86%' }} />
                      <span style={{ width: '64%' }} />
                    </div>
                  </div>
                  <div className="book-turn-leaf__face book-turn-leaf__back">
                    <div className="book-turn-leaf__lines">
                      <span style={{ width: '66%' }} />
                      <span style={{ width: '84%' }} />
                      <span style={{ width: '79%' }} />
                      <span style={{ width: '88%' }} />
                      <span style={{ width: '52%' }} />
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Lipatan jahitan tengah buku & pita pembatas berornamen manik emas */}
            <div aria-hidden="true" className="book-spine-crease" />
            <div aria-hidden="true" className="book-ribbon">
              <div className="book-ribbon__band" />
              <div className="book-ribbon__bead" />
            </div>

            {/* ================= SAYAP KIRI 3D (SAMPUL DEPAN SAAT TERTUTUP -> HALAMAN CERITA SAAT TERBUKA) ================= */}
            <div className="fairytale-wing-left">
              {/* Sisi Luar: SAMPUL DEPAN BUKU DONGENG BERORNAMEN EMAS (tampak saat buku mulai membuka!) */}
              <div aria-hidden="true" className="fairytale-front-cover">
                <BrassCornerClasp position="tr" />
                <BrassCornerClasp position="br" />
                <div className="fairytale-front-cover__frame">
                  <span className="font-handwriting text-[#e8cf9c] text-[24px] leading-none">
                    Pustaka Filosofi Nusantara
                  </span>
                  <div className="my-[14px] w-[54px] h-[54px] rounded-full border border-[#dcb66e]/60 flex items-center justify-center bg-[#10241c]/60">
                    <svg viewBox="0 0 32 32" className="w-[28px] h-[28px] text-[#f0cf8e]" fill="none">
                      <path
                        d="M16 4 L19.2 12.2 L28 13 L21.2 18.6 L23.4 27 L16 22.2 L8.6 27 L10.8 18.6 L4 13 L12.8 12.2 Z"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        fill="rgba(240, 207, 142, 0.16)"
                      />
                    </svg>
                  </div>
                  <span className="font-playfair font-bold text-[#fff5df] text-[30px] leading-[1.15]">
                    Kisah Batik Papua
                  </span>
                  <span className="font-playfair italic text-[#d9be8b] text-[14px] mt-[8px]">
                    Cerita Motif {displayMotif.name}
                  </span>
                </div>
              </div>

              {/* Sisi Dalam: SAMPUL KIRI + TUMPUKAN KERTAS MELENGKUNG + LEMBAR CERITA */}
              <div className="fairytale-wing-left__inner">
                <div className="fairytale-board fairytale-board--left">
                  <BrassCornerClasp position="tl" />
                  <BrassCornerClasp position="bl" />

                  <div className="fairytale-sheaf-left">
                    {/* Lengkungan kubah kertas atas */}
                    <PageTopArch side="left" />

                    <section
                      aria-label="Halaman kiri: cerita motif batik"
                      className="book-page-left px-[24px] sm:px-[34px] lg:px-[42px] pt-[14px] sm:pt-[18px] pb-[14px] sm:pb-[18px] flex flex-col justify-between min-h-[455px] lg:min-h-[530px]"
                    >
                      <div aria-hidden="true" className="book-paper-grain" />
                      <div
                        aria-hidden="true"
                        className="fairytale-page-filigree fairytale-page-filigree--left"
                      />
                      <PageCornerFlourish className="absolute top-[11px] left-[17px]" />

                      <div
                        aria-hidden="true"
                        className={`paper-corner-curl paper-corner-curl--left ${
                          curlHintDir === 'prev' ? 'paper-corner-curl--active-left' : ''
                        }`}
                      />

                      <div
                        key={displayMotif.id}
                        data-paper-scroll
                        className="book-content-settle book-page-scroll relative z-10 flex flex-col gap-[13px] max-h-[60vh] md:max-h-none overflow-y-auto pr-[2px]"
                      >
                        {/* Catatan kepala halaman */}
                        <div className="flex items-center justify-between gap-[12px] min-h-[32px] pb-[7px] border-b border-[#d7c6ac]/80">
                          <span className="font-handwriting text-[#8f442c] text-[20px] leading-none -rotate-1">
                            Dari {displayMotif.origin}
                          </span>
                          <span className="font-playfair italic text-[#856e54] text-[12.5px] whitespace-nowrap shrink-0">
                            Kisah {displayMotif.indexLabel} dari {String(BATIK_CATALOG.length).padStart(2, '0')}
                          </span>
                        </div>

                        {/* Judul Motif + Ornamen Buku Dongeng */}
                        <div className="flex flex-col gap-[5px] pt-[2px]">
                          <h3 className="font-playfair font-bold text-[#261f17] text-[28px] sm:text-[34px] leading-[1.12] tracking-[-0.02em]">
                            Batik {displayMotif.name}
                          </h3>
                          <FairytaleTitleFlourish />
                        </div>

                        {/* Paragraf cerita dengan kotak huruf awal berornamen dongeng (Illuminated Drop Cap) */}
                        <p className="fairytale-dropcap text-[#3b3126] text-[14.5px] sm:text-[15px] leading-[1.76] m-0">
                          {displayMotif.story}
                        </p>

                        {/* Kutipan makna filosofis */}
                        <blockquote className="relative m-0 mt-[2px] pl-[17px] pr-[12px] py-[9px] bg-[#ede2cc]/60 border-l-[2.5px] border-[#28604b]/75 rounded-r-[10px] flex flex-col gap-[3px]">
                          <span
                            aria-hidden="true"
                            className="font-playfair text-[#28604b]/25 text-[36px] leading-none absolute -top-[3px] right-[10px] select-none"
                          >
                            &ldquo;
                          </span>
                          <span className="font-handwriting text-[#204c3b] text-[20px] leading-none">
                            Pesan &amp; makna di balik kain
                          </span>
                          <p className="text-[#493e31] text-[13.5px] sm:text-[14px] leading-[1.68] m-0">
                            {displayMotif.philosophy}
                          </p>
                        </blockquote>

                        {/* Sumber inspirasi */}
                        <div className="pt-[2px] flex items-baseline gap-[8px] text-[13.5px]">
                          <span className="font-playfair italic text-[#6d5a46] shrink-0">
                            Terinspirasi dari:
                          </span>
                          <span className="font-medium text-[#2c241b]">
                            {displayMotif.inspiration}
                          </span>
                        </div>
                      </div>

                      {/* Kaki halaman kiri */}
                      <div className="mt-[14px] pt-[10px] border-t border-[#dac9af]/80 flex items-center justify-between gap-[10px] relative z-20">
                        <button
                          type="button"
                          onClick={() => handleTurnPage(prevMotif.id, 'prev')}
                          className="group inline-flex items-center gap-[6px] text-[#203b30] hover:text-[#98452d] text-[13.5px] font-medium cursor-pointer transition-colors py-[3px]"
                        >
                          <span className="transition-transform duration-300 group-hover:-translate-x-1">
                            ←
                          </span>
                          <span>{prevMotif.name}</span>
                        </button>
                        <span className="font-playfair text-[#856f56] text-[12.5px] italic">
                          ~ {leftPageNum} ~
                        </span>
                      </div>
                    </section>

                    {/* Lengkungan tumpukan kertas bawah */}
                    <PageBottomSheafArch side="left" />
                  </div>
                </div>
              </div>
            </div>

            {/* ================= SAYAP KANAN (SAMPUL KANAN + KERTAS MELENGKUNG + BINGKAI BATIK MADING) ================= */}
            <div className="fairytale-wing-right relative z-10">
              <div className="fairytale-board fairytale-board--right">
                <BrassCornerClasp position="tr" />
                <BrassCornerClasp position="br" />

                <div className="fairytale-sheaf-right">
                  {/* Lengkungan kubah kertas atas */}
                  <PageTopArch side="right" />

                  <section
                    aria-label="Halaman kanan: gambar motif batik berbingkai"
                    className="book-page-right px-[24px] sm:px-[34px] lg:px-[42px] pt-[14px] sm:pt-[18px] pb-[14px] sm:pb-[18px] flex flex-col justify-between min-h-[440px] lg:min-h-[530px]"
                  >
                    <div aria-hidden="true" className="book-paper-grain" />
                    <div
                      aria-hidden="true"
                      className="fairytale-page-filigree fairytale-page-filigree--right"
                    />
                    <PageCornerFlourish className="absolute top-[11px] right-[17px] rotate-90" />

                    <div
                      aria-hidden="true"
                      className={`paper-corner-curl paper-corner-curl--right ${
                        curlHintDir === 'next' ? 'paper-corner-curl--active-right' : ''
                      }`}
                    />

                    {/* Baris atas halaman kanan + tombol tutup */}
                    <div className="relative z-20 flex items-center justify-between gap-[10px] min-h-[32px] pb-[7px] border-b border-[#d7c6ac]/80">
                      <span className="font-handwriting text-[#6f5a43] text-[20px] leading-none rotate-[0.6deg]">
                        Lembar rupa &amp; kain
                      </span>
                      <button
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup buku cerita motif"
                        className="inline-flex items-center gap-[5px] px-[11px] py-[4px] rounded-full bg-[#ebe0ca] hover:bg-[#dfd0b3] border border-[#cbb796]/60 text-[#2c231a] text-[12px] font-medium cursor-pointer transition-colors"
                      >
                        <span>Tutup</span>
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.3"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>

                    {/* Bingkai motif batik yang ditempel jarum mading */}
                    <div
                      key={`frame-${displayMotif.id}`}
                      className="book-content-settle relative z-10 my-auto py-[14px] flex flex-col items-center gap-[14px]"
                    >
                      <div className="mading-frame-wrap w-full max-w-[326px] mx-auto pt-[10px]">
                        <MadingPushPin
                          className="-top-[11px] left-[20px]"
                          tilt={-14}
                          variant="terracotta"
                        />
                        <MadingPushPin
                          className="-top-[7px] right-[24px]"
                          tilt={11}
                          variant="emerald"
                        />

                        <div
                          aria-hidden="true"
                          className="mading-washi-tape -bottom-[7px] -right-[10px] -rotate-[18deg]"
                        />

                        <div className="mading-wood-frame">
                          <div className="mading-mat-board">
                            <div className="mading-photo-well h-[200px] sm:h-[220px] w-full bg-[#241c15]">
                              {displayMotif.isAsmatCrop ? (
                                <img
                                  alt={`Motif Batik ${displayMotif.name}`}
                                  src={displayMotif.img}
                                  className="absolute h-[174.55%] left-[-17.93%] top-[-14.73%] w-[134.83%] max-w-none select-none"
                                />
                              ) : (
                                <img
                                  alt={`Motif Batik ${displayMotif.name}`}
                                  src={displayMotif.img}
                                  className="absolute inset-0 size-full object-cover select-none"
                                />
                              )}
                            </div>

                            <div className="pt-[8px] px-[4px] flex items-baseline justify-between gap-[8px]">
                              <span className="font-handwriting text-[#2f251c] text-[21px] leading-none">
                                Motif {displayMotif.name}
                              </span>
                              <span className="font-handwriting text-[#8b6f52] text-[17px] leading-none">
                                arsip #{displayMotif.indexLabel}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Secarik kertas catatan kecil tentang pola & warna */}
                      <div className="mading-note-slip w-full max-w-[326px]">
                        <span className="font-handwriting text-[#8f442c] text-[18px] leading-none block mb-[2px]">
                          Catatan warna &amp; pola:
                        </span>
                        <p className="text-[#493e32] text-[13px] leading-[1.56] m-0">
                          {displayMotif.visualCharacter}
                        </p>
                      </div>
                    </div>

                    {/* Kaki lembar kanan */}
                    <div className="mt-[8px] pt-[10px] border-t border-[#dac9af]/80 flex flex-wrap items-center justify-between gap-[10px] relative z-20">
                      <span className="font-playfair text-[#856f56] text-[12.5px] italic">
                        ~ {rightPageNum} ~
                      </span>

                      <div className="flex items-center gap-[12px] ml-auto">
                        <button
                          type="button"
                          onClick={() => {
                            onClose()
                            onTryMotif(displayMotif.tryOnKey)
                          }}
                          className="btn-tactile bg-[#28604b] hover:bg-[#1f4f3d] text-[#fff8ea] font-medium text-[13px] px-[15px] py-[8px] rounded-[11px] cursor-pointer shadow-xs"
                        >
                          Coba motif di AR
                        </button>

                        <button
                          type="button"
                          onClick={() => handleTurnPage(nextMotif.id, 'next')}
                          className="group inline-flex items-center gap-[6px] text-[#203b30] hover:text-[#98452d] text-[13.5px] font-medium cursor-pointer transition-colors py-[3px]"
                        >
                          <span>{nextMotif.name}</span>
                          <span className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                          </span>
                        </button>
                      </div>
                    </div>
                  </section>

                  {/* Lengkungan tumpukan kertas bawah */}
                  <PageBottomSheafArch side="right" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Petunjuk halus interaksi kertas di bawah buku */}
        <p className="hidden md:block mt-[22px] mb-0 font-handwriting text-[#f0e3ca]/85 text-[19px] tracking-[0.01em] select-none pointer-events-none">
          Scroll perlahan atau klik nama motif di sudut halaman untuk membalik lembar filosofi
        </p>
      </div>
    </div>
  )
}

export default MotifStoryModal
