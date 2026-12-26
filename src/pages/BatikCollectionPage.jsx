import { useEffect, useState } from 'react'
import { NavLink, useRouter } from '../router'
import { BATIK_CATALOG } from '../data/batikCatalog'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import MotifStoryModal from '../components/MotifStoryModal'
import imgPengantarKoleksi from '../assets/figma/cbbfd00d6147254a.png'
import imgPolaTepiKanan from '../assets/figma/a066eca13c36e95e.svg'
import imgPolaTepiKiri from '../assets/figma/f9620a5c69f18030.svg'

const BatikCollectionPage = () => {
  const { navigate } = useRouter()
  const [storyMotifId, setStoryMotifId] = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="bg-[#fafbf7] min-h-screen w-full flex flex-col">
      <Navbar />

      <main className="flex-1 w-full">
        {/* Pengantar koleksi */}
        <section className="relative w-full overflow-hidden">
          <img
            alt="Suasana rumah adat Papua"
            src={imgPengantarKoleksi}
            className="absolute inset-0 size-full object-cover pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#132920]/85 via-[#132920]/60 to-[#132920]/30 pointer-events-none"
          />
          <div className="figma-container figma-px py-[52px] sm:py-[64px] flex items-center justify-start relative z-10">
            <div className="flex flex-col gap-[20px] items-start text-white w-full max-w-[620px]">
              <p className="font-medium text-[12px] tracking-[1.6px] leading-[1.55]">
                BERANDA / KOLEKSI BATIK
              </p>
              <h1 className="font-playfair font-semibold text-[46px] sm:text-[64px] lg:text-[84px] leading-[1.07] tracking-[-0.025em]">
                <span className="block">Koleksi Batik</span>
                <span className="block text-[#d48169]">Papua</span>
              </h1>
              <p className="text-[15px] sm:text-[17px] leading-[1.55]">
                Kenali empat motif batik Papua dan coba motif favoritmu lewat AR.
              </p>
            </div>
          </div>
        </section>

        {/* Arsip motif */}
        <section className="w-full bg-[#fafbf7]">
          <div className="figma-container figma-px pt-[56px] pb-[64px] lg:pt-[76px] lg:pb-[84px] flex flex-col gap-[30px]">
            <div className="flex flex-col gap-[8px] items-start w-full">
              <h2 className="font-playfair font-semibold text-[#292b24] text-[32px] sm:text-[42px] lg:text-[50px] leading-[1.15]">
                Kenali empat motif batik
              </h2>
              <p className="text-[#6f5d4d] text-[15px] sm:text-[16px] leading-[1.55]">
                Lihat detail pola, warna, dan inspirasi tiap motif.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] w-full">
              {BATIK_CATALOG.map((motif) => (
                <article
                  key={motif.id}
                  className="bg-white rounded-[26px] figma-card-shadow overflow-hidden flex flex-col"
                >
                  <div className="h-[220px] sm:h-[288px] w-full relative overflow-hidden shrink-0">
                    {motif.isAsmatCrop ? (
                      <img
                        alt={motif.name}
                        src={motif.img}
                        className="absolute h-[174.55%] left-[-17.93%] top-[-14.73%] w-[134.83%] max-w-none"
                      />
                    ) : (
                      <img
                        alt={motif.name}
                        src={motif.img}
                        className="absolute inset-0 size-full object-cover"
                      />
                    )}
                  </div>

                  <div className="pt-[22px] pb-[24px] px-[22px] sm:px-[26px] flex flex-col gap-[16px] flex-1">
                    <div className="flex flex-col gap-[4px]">
                      <h3 className="font-playfair font-semibold text-[#292b24] text-[28px] sm:text-[34px] leading-[1.15]">
                        {motif.name}
                      </h3>
                      <p className="text-[#6f5d4d] text-[15px] leading-[1.55]">
                        {motif.collectionDesc}
                      </p>
                    </div>

                    <div className="bg-[#d6e1d7] h-px w-full" />

                    <div className="flex flex-col gap-[3px] leading-[1.55]">
                      <p className="font-medium text-[#28604b] text-[11px] tracking-[1.25px]">
                        INSPIRASI
                      </p>
                      <p className="font-medium text-[#292b24] text-[14px]">
                        {motif.inspiration}
                      </p>
                    </div>

                    <div className="pt-[2px] flex flex-wrap items-center gap-[10px]">
                      <button
                        type="button"
                        onClick={() => navigate('/try-on', { batik: motif.tryOnKey })}
                        className="btn-tactile bg-[#28604b] hover:bg-[#1f4f3d] text-[#fff8ea] font-medium text-[14px] leading-[1.55] px-[14px] py-[10px] rounded-[13px] w-[156px] text-center cursor-pointer"
                      >
                        Coba motif
                      </button>
                      <button
                        type="button"
                        onClick={() => setStoryMotifId(motif.id)}
                        className="btn-tactile bg-[#e7f1e8] hover:bg-[#d8eadb] text-[#203b30] font-medium text-[14px] leading-[1.55] px-[18px] py-[10px] rounded-[13px] text-center cursor-pointer"
                      >
                        Baca cerita
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Coba batik lewat AR */}
        <section className="relative w-full bg-[#e7f1e8] overflow-hidden">
          <div
            aria-hidden="true"
            className="hidden md:block absolute right-0 top-0 h-full w-[220px] pointer-events-none select-none [mask-image:linear-gradient(to_left,black_55%,transparent_100%)]"
          >
            <img alt="" src={imgPolaTepiKanan} className="block size-full object-cover max-w-none" />
          </div>
          <div
            aria-hidden="true"
            className="hidden md:flex items-center justify-center absolute left-0 top-0 h-full w-[220px] pointer-events-none select-none [mask-image:linear-gradient(to_right,black_55%,transparent_100%)]"
          >
            <div className="-scale-y-100 rotate-180 size-full">
              <img alt="" src={imgPolaTepiKiri} className="block size-full object-cover max-w-none" />
            </div>
          </div>

          <div className="figma-container figma-px py-[56px] sm:py-[68px] flex flex-col gap-[16px] items-center text-center relative z-10">
            <p className="font-medium text-[#28604b] text-[12px] tracking-[1.5px] leading-[1.55]">
              COBA LEWAT AR
            </p>
            <h2 className="font-playfair font-semibold text-[#203b30] text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.15]">
              Sudah menemukan motif favorit?
            </h2>
            <p className="text-[#465e50] text-[15px] sm:text-[16px] leading-[1.55]">
              Aktifkan kamera untuk melihat motifnya saat kamu pakai.
            </p>
            <NavLink
              to="/try-on"
              className="btn-tactile bg-[#28604b] hover:bg-[#1f4f3d] text-white font-medium text-[15px] leading-[1.55] px-[20px] py-[12px] rounded-[13px] mt-[4px]"
            >
              Coba AR
            </NavLink>
          </div>
        </section>
      </main>

      <Footer copyrightText="© 2026 Nayowa. Merayakan batik Papua." />

      <MotifStoryModal
        motifId={storyMotifId}
        onClose={() => setStoryMotifId(null)}
        onSelectMotif={(id) => setStoryMotifId(id)}
        onTryMotif={(tryOnKey) => navigate('/try-on', { batik: tryOnKey })}
      />
    </div>
  )
}

export default BatikCollectionPage
