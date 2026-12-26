import { useState } from 'react'
import { NavLink, useRouter } from '../router'
import { BATIK_CATALOG } from '../data/batikCatalog'
import MotifStoryModal from './MotifStoryModal'

const MotifSection = () => {
  const { navigate } = useRouter()
  const [selectedId, setSelectedId] = useState(BATIK_CATALOG[0].id)
  const [storyMotifId, setStoryMotifId] = useState(null)

  const activeMotif = BATIK_CATALOG.find((m) => m.id === selectedId) || BATIK_CATALOG[0]
  const otherMotifs = BATIK_CATALOG.filter((m) => m.id !== activeMotif.id)

  return (
    <>
      {/* Koleksi motif pilihan */}
      <section id="motif" className="w-full bg-[#f1f5ee]">
        <div className="figma-container figma-px py-[64px] lg:py-[88px] flex flex-col gap-[32px] lg:gap-[40px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[16px] w-full">
            <div className="flex flex-col gap-[12px] max-w-[840px]">
              <h2 className="font-playfair font-semibold text-[#292b24] text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.2] tracking-[-0.02em]">
                Empat motif batik Papua
              </h2>
              <p className="text-[#6f5d4d] text-[15px] sm:text-[16px] leading-[1.65]">
                Kenali inspirasinya dan coba motif yang kamu suka.
              </p>
            </div>
            <NavLink
              to="/batik-collection"
              className="font-medium text-[#28604b] text-[15px] leading-[1.65] whitespace-nowrap hover:underline shrink-0"
            >
              Lihat semua motif →
            </NavLink>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px] xl:gap-[24px] w-full">
            {BATIK_CATALOG.map((motif) => (
              <article
                key={motif.id}
                className="bg-white rounded-[24px] figma-card-shadow overflow-hidden flex flex-col h-full relative"
              >
                <div className="h-[224px] w-full relative overflow-hidden shrink-0">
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

                <div className="absolute bg-[#292b24] h-[32px] w-[36px] left-[14px] top-[14px] flex items-center justify-center">
                  <span className="font-medium text-[#fff8ea] text-[12px] leading-none">
                    {motif.indexLabel}
                  </span>
                </div>

                <div className="px-[22px] py-[22px] flex-1 flex flex-col gap-[16px]">
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="font-manrope font-bold text-[#292b24] text-[22px] xl:text-[25px] leading-[1.2] tracking-[-0.01em]">
                      {motif.name}
                    </h3>
                    <p className="text-[#6f5d4d] text-[14px] leading-[1.65]">
                      {motif.homeDesc}
                    </p>
                  </div>
                  <div className="mt-auto grid grid-cols-2 gap-[8px] w-full pt-[4px]">
                    <button
                      type="button"
                      onClick={() => setStoryMotifId(motif.id)}
                      className="btn-tactile bg-[#e7f1e8] hover:bg-[#d8eadb] text-[#203b30] font-medium text-[13px] leading-[1.5] px-[10px] py-[10px] rounded-[13px] text-center cursor-pointer whitespace-nowrap"
                    >
                      Baca cerita
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/try-on', { batik: motif.tryOnKey })}
                      className="btn-tactile bg-[#28604b] hover:bg-[#1f4f3d] text-[#fff8ea] font-medium text-[13px] leading-[1.5] px-[10px] py-[10px] rounded-[13px] text-center cursor-pointer whitespace-nowrap"
                    >
                      Coba motif
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pengalaman augmented reality */}
      <section className="w-full bg-[#e7f1e8]">
        <div className="figma-container figma-px py-[64px] lg:py-[88px] flex flex-col xl:flex-row items-center justify-between gap-[40px] xl:gap-[80px]">
          <div className="flex flex-col gap-[24px] items-start w-full xl:w-[440px] shrink-0">
            <p className="font-medium text-[#28604b] text-[12px] tracking-[0.7px] leading-[1.5]">
              COBA LEWAT AR
            </p>
            <h2 className="font-playfair font-semibold text-[#203b30] text-[32px] sm:text-[38px] lg:text-[44px] leading-[1.2] tracking-[-0.02em]">
              Seperti apa batiknya saat kamu pakai?
            </h2>
            <p className="text-[#465e50] text-[15px] sm:text-[16px] leading-[1.65]">
              Pilih motif, nyalakan kamera, dan lihat tampilannya tanpa berganti baju.
            </p>
            <NavLink
              to="/try-on"
              className="btn-tactile bg-[#28604b] hover:bg-[#1f4f3d] text-white font-medium text-[15px] leading-[1.65] px-[22px] py-[14px] rounded-[13px] w-[205px] text-center"
            >
              Coba AR
            </NavLink>
            <p className="text-[#465e50] text-[13px] leading-[1.65]">
              Pakai browser yang mendukung akses kamera.
            </p>
          </div>

          {/* Ilustrasi pengalaman virtual try-on */}
          <div className="bg-white rounded-[26px] figma-card-shadow overflow-hidden flex flex-col w-full xl:w-[720px]">
            <div className="px-[22px] py-[16px] flex items-center justify-between w-full">
              <p className="font-manrope font-bold text-[#203b30] text-[14px] leading-[1.2] tracking-[-0.01em]">
                Nayowa / Coba AR
              </p>
            </div>

            <div className="px-[16px] sm:px-[20px] pb-[20px] flex flex-col md:flex-row gap-[20px] items-stretch w-full">
              <div className="bg-[#d6e5d8] rounded-[16px] h-[260px] sm:h-[340px] md:h-[390px] w-full md:flex-1 relative overflow-hidden">
                {activeMotif.isAsmatCrop ? (
                  <img
                    key={activeMotif.id}
                    alt={`Pratinjau motif ${activeMotif.name}`}
                    src={activeMotif.img}
                    className="absolute h-[174.55%] left-[-17.93%] top-[-14.73%] w-[134.83%] max-w-none transition-opacity duration-300"
                  />
                ) : (
                  <img
                    key={activeMotif.id}
                    alt={`Pratinjau motif ${activeMotif.name}`}
                    src={activeMotif.img}
                    className="absolute inset-0 size-full object-cover transition-opacity duration-300"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[110px] bg-gradient-to-t from-black/35 to-transparent pointer-events-none"
                />
                <div className="absolute bg-[#fffefa]/95 backdrop-blur-xs left-[16px] bottom-[16px] px-[14px] py-[10px] rounded-[10px] figma-card-shadow-sm max-w-[calc(100%-32px)] sm:w-[250px] z-10">
                  <p className="font-medium text-[#292b24] text-[12px] tracking-[0.7px] leading-[1.5]">
                    {activeMotif.name} · Pratinjau AR
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-[16px] items-start w-full md:w-[220px] shrink-0">
                <p className="font-manrope font-bold text-[#203b30] text-[21px] leading-[1.2] tracking-[-0.01em]">
                  Pilih motif
                </p>
                <p className="font-medium text-[#465e50] text-[12px] tracking-[0.7px] leading-[1.5]">
                  Motif terpilih
                </p>

                <div className="bg-[#e4f0e5] rounded-[16px] p-[14px] figma-card-shadow-sm flex flex-col gap-[12px] w-full">
                  <div className="h-[102px] w-full rounded-[8px] relative overflow-hidden">
                    {activeMotif.isAsmatCrop ? (
                      <img
                        alt={activeMotif.name}
                        src={activeMotif.img}
                        className="absolute h-[174.55%] left-[-17.93%] top-[-14.73%] w-[134.83%] max-w-none"
                      />
                    ) : (
                      <img
                        alt={activeMotif.name}
                        src={activeMotif.img}
                        className="absolute inset-0 size-full object-cover"
                      />
                    )}
                  </div>
                  <p className="font-manrope font-bold text-[#203b30] text-[15px] leading-[1.2] tracking-[-0.01em]">
                    {activeMotif.name}
                  </p>
                  <p className="font-medium text-[#465e50] text-[12px] tracking-[0.7px] leading-[1.5]">
                    {activeMotif.demoTagline}
                  </p>
                </div>

                <div className="flex gap-[10px] items-start w-full">
                  {otherMotifs.map((motif) => (
                    <button
                      key={motif.id}
                      type="button"
                      onClick={() => setSelectedId(motif.id)}
                      aria-label={`Pratinjau ${motif.name}`}
                      className="relative rounded-[8px] shrink-0 size-[62px] overflow-hidden cursor-pointer hover:opacity-90 transition-opacity ring-1 ring-black/5"
                    >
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
                    </button>
                  ))}
                </div>

                <p className="font-medium text-[#465e50] text-[12px] tracking-[0.7px] leading-[1.5]">
                  Coba juga motif lain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <MotifStoryModal
        motifId={storyMotifId}
        onClose={() => setStoryMotifId(null)}
        onSelectMotif={(id) => setStoryMotifId(id)}
        onTryMotif={(tryOnKey) => navigate('/try-on', { batik: tryOnKey })}
      />
    </>
  )
}

export default MotifSection
