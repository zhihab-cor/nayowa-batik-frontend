import { useEffect } from 'react'
import { BATIK_CATALOG } from '../data/batikCatalog'
import { useRetainedValue } from '../utils/useMotion'
import { PresenceModal } from './MotionUI'

const MotifStoryModal = ({ motifId, onClose, onSelectMotif, onTryMotif }) => {
  const currentIdx = BATIK_CATALOG.findIndex((m) => m.id === motifId)
  const activeMotif = currentIdx >= 0 ? BATIK_CATALOG[currentIdx] : null
  const retainedMotif = useRetainedValue(activeMotif, 220)

  const displayMotif = activeMotif || retainedMotif
  const displayIdx = displayMotif
    ? Math.max(0, BATIK_CATALOG.findIndex((m) => m.id === displayMotif.id))
    : 0
  const prevMotif = BATIK_CATALOG[(displayIdx - 1 + BATIK_CATALOG.length) % BATIK_CATALOG.length]
  const nextMotif = BATIK_CATALOG[(displayIdx + 1) % BATIK_CATALOG.length]

  useEffect(() => {
    if (!activeMotif) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onSelectMotif(prevMotif.id)
      if (e.key === 'ArrowRight') onSelectMotif(nextMotif.id)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeMotif, onClose, onSelectMotif, prevMotif.id, nextMotif.id])

  return (
    <PresenceModal
      open={Boolean(activeMotif)}
      onClose={onClose}
      ariaLabel={displayMotif ? `Edukasi cerita dan filosofi motif ${displayMotif.name}` : 'Edukasi motif batik'}
      panelStyle={{
        backgroundColor: '#fafbf7',
        border: '1px solid #d6e1d7',
        borderRadius: '24px',
        maxWidth: '680px',
        width: '100%',
        maxHeight: '90vh',
        overflow: 'hidden',
        padding: 0,
        color: '#292b24',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {displayMotif && (
        <div className="flex flex-col max-h-[90vh] w-full">
          {/* Header visual motif */}
          <div className="relative h-[180px] sm:h-[210px] w-full overflow-hidden shrink-0">
            {displayMotif.isAsmatCrop ? (
              <img
                alt={displayMotif.name}
                src={displayMotif.img}
                className="absolute h-[174.55%] left-[-17.93%] top-[-14.73%] w-[134.83%] max-w-none"
              />
            ) : (
              <img
                alt={displayMotif.name}
                src={displayMotif.img}
                className="absolute inset-0 size-full object-cover"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#142a21]/85 via-[#142a21]/25 to-[#142a21]/30"
            />

            <div className="absolute top-[14px] left-[16px] flex items-center gap-[8px]">
              <span className="bg-[#292b24] text-[#fff8ea] text-[12px] font-medium px-[10px] py-[5px]">
                {displayMotif.indexLabel}
              </span>
              <span className="bg-[#fafbf7]/90 backdrop-blur-xs text-[#203b30] text-[12px] font-medium px-[12px] py-[5px] rounded-[999px]">
                {displayMotif.origin}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela cerita motif"
              className="absolute top-[14px] right-[16px] size-[36px] rounded-full bg-[#fafbf7]/90 hover:bg-white text-[#292b24] flex items-center justify-center cursor-pointer transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="absolute bottom-[16px] left-[20px] right-[20px]">
              <p className="font-medium text-[#dcede0] text-[12px]">
                Cerita motif
              </p>
              <h3 className="font-playfair font-semibold text-white text-[30px] sm:text-[36px] leading-[1.12] mt-[2px]">
                Batik {displayMotif.name}
              </h3>
            </div>
          </div>

          {/* Konten edukasi scrollable */}
          <div className="p-[20px] sm:p-[26px] overflow-y-auto flex-1 flex flex-col gap-[18px]">
            <div className="flex flex-col gap-[6px]">
              <h4 className="font-manrope font-bold text-[#203b30] text-[15px] tracking-[-0.01em]">
                Asal cerita
              </h4>
              <p className="text-[#5b5349] text-[14px] sm:text-[15px] leading-[1.68]">
                {displayMotif.story}
              </p>
            </div>

            <div className="bg-[#f1f5ee] border border-[#d6e1d7] rounded-[16px] p-[16px] sm:p-[18px] flex flex-col gap-[8px]">
              <h4 className="font-manrope font-bold text-[#203b30] text-[15px] tracking-[-0.01em]">
                Makna &amp; filosofi
              </h4>
              <p className="text-[14px] sm:text-[14.5px] leading-[1.68] text-[#465e50] m-0">
                {displayMotif.philosophy}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
              <div className="bg-white border border-[#d6e1d7] rounded-[14px] px-[14px] py-[12px] flex flex-col gap-[3px]">
                <span className="font-medium text-[#28604b] text-[12px]">
                  Inspirasi utama
                </span>
                <span className="text-[#292b24] text-[14px] font-medium leading-[1.5]">
                  {displayMotif.inspiration}
                </span>
              </div>
              <div className="bg-white border border-[#d6e1d7] rounded-[14px] px-[14px] py-[12px] flex flex-col gap-[3px]">
                <span className="font-medium text-[#28604b] text-[12px]">
                  Ciri pola &amp; warna
                </span>
                <span className="text-[#5b5349] text-[13.5px] leading-[1.5]">
                  {displayMotif.visualCharacter}
                </span>
              </div>
            </div>
          </div>

          {/* Footer aksi & navigasi antar motif */}
          <div className="border-t border-[#d6e1d7] bg-[#f1f5ee] px-[16px] sm:px-[24px] py-[14px] flex flex-wrap items-center justify-between gap-[10px] shrink-0">
            <div className="flex items-center gap-[8px]">
              <button
                type="button"
                onClick={() => onSelectMotif(prevMotif.id)}
                className="px-[12px] py-[8px] rounded-[10px] border border-[#d6e1d7] bg-white hover:bg-[#e7f1e8] text-[#203b30] text-[13px] font-medium cursor-pointer transition-colors"
              >
                ← {prevMotif.name}
              </button>
              <button
                type="button"
                onClick={() => onSelectMotif(nextMotif.id)}
                className="px-[12px] py-[8px] rounded-[10px] border border-[#d6e1d7] bg-white hover:bg-[#e7f1e8] text-[#203b30] text-[13px] font-medium cursor-pointer transition-colors"
              >
                {nextMotif.name} →
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose()
                onTryMotif(displayMotif.tryOnKey)
              }}
              className="btn-tactile bg-[#28604b] hover:bg-[#1f4f3d] text-white font-medium text-[14px] px-[18px] py-[10px] rounded-[12px] cursor-pointer"
            >
              Coba motif di AR
            </button>
          </div>
        </div>
      )}
    </PresenceModal>
  )
}

export default MotifStoryModal
