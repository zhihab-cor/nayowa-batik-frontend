import { NavLink } from '../router'
import imgMaskotNayowa from '../assets/figma/9ebce5caa2f9029a.png'
import imgFrame from '../assets/figma/fee8ff426832fc0d.svg'
import imgDistantHills from '../assets/figma/339467bad0685cab.svg'
import imgMiddleHills from '../assets/figma/1d561ef30225a9bc.svg'
import imgShoreline from '../assets/figma/782cce78f182ec71.svg'
import imgWater from '../assets/figma/8e2e3761a9dffa67.svg'
import imgLeftSago from '../assets/figma/060c3ad87ec03a44.svg'
import imgRightSago from '../assets/figma/4a4ecb38885ff223.svg'

const Hero = () => {
  return (
    <section className="relative w-full bg-[#fafbf7] overflow-hidden figma-hero">
      {/* Lanskap Papua berlapis */}
      <div aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden">
        <img alt="" src={imgFrame} className="absolute inset-0 size-full object-cover max-w-none" />
        <div className="absolute inset-[41%_0_30%_0]">
          <img alt="" src={imgDistantHills} className="absolute inset-0 size-full object-cover object-bottom max-w-none" />
        </div>
        <div className="absolute inset-[49.13%_0_29.11%_0]">
          <img alt="" src={imgMiddleHills} className="absolute inset-0 size-full object-cover object-bottom max-w-none" />
        </div>
        <div className="absolute inset-[63.91%_0_30.13%_0]">
          <img alt="" src={imgShoreline} className="absolute inset-0 size-full object-cover object-center max-w-none" />
        </div>
        <div className="absolute inset-[67.86%_0_0_0]">
          <img alt="" src={imgWater} className="absolute inset-0 size-full object-cover object-top max-w-none" />
        </div>
        <div className="absolute left-0 bottom-0 w-[86px] lg:w-[96px] h-[190px] hidden sm:block">
          <img alt="" src={imgLeftSago} className="block size-full object-contain object-left-bottom max-w-none" />
        </div>
        <div className="absolute right-0 bottom-0 w-[96px] lg:w-[110px] h-[225px] hidden sm:block">
          <img alt="" src={imgRightSago} className="block size-full object-contain object-right-bottom max-w-none" />
        </div>
      </div>

      {/* Konten Hero */}
      <div className="figma-container figma-hero-grid relative z-10">
        {/* Maskot Nayowa */}
        <div className="figma-hero-mascot relative">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img
              alt="Maskot Nayowa burung cenderawasih memegang tifa"
              src={imgMaskotNayowa}
              className="absolute h-full left-[-8.6%] top-0 w-[117.05%] max-w-none object-contain"
            />
          </div>
        </div>

        {/* Pesan utama + Kartu CTA */}
        <div className="figma-hero-text-col">
          <div className="figma-hero-title pb-[16px]">
            <h1 className="font-playfair font-black tracking-[-0.03em] leading-[1.04]">
              <span className="block text-[#292b24] text-[42px] sm:text-[54px] lg:text-[62px] xl:text-[72px]">
                Kenali cerita
              </span>
              <span className="block text-[#292b24] text-[42px] sm:text-[54px] lg:text-[62px] xl:text-[72px]">
                di balik batik
              </span>
              <span className="block text-[#98452d] text-[58px] sm:text-[74px] lg:text-[86px] xl:text-[100px]">
                Papua
              </span>
            </h1>
          </div>

          <div className="figma-hero-card bg-[#234b3cf7] rounded-[24px] px-[24px] sm:px-[30px] py-[24px] sm:py-[28px] figma-card-shadow flex flex-col gap-[24px] items-start">
            <p className="text-[#fff4e3] text-[15px] sm:text-[17px] leading-[1.7] w-full">
              Pilih motif yang kamu suka, lalu coba lewat kamera.
            </p>
            <div className="flex flex-wrap gap-[16px] sm:gap-[24px] items-center w-full">
              <NavLink
                to="/try-on"
                className="btn-tactile bg-[#dcede0] hover:bg-[#cfe7d5] text-[#203b30] text-[15px] leading-[1.65] px-[24px] py-[14px] rounded-[13px] text-center whitespace-nowrap"
              >
                Coba AR
              </NavLink>
              <NavLink
                to="/batik-collection"
                className="btn-tactile bg-[#47745f] hover:bg-[#3d6653] text-white font-medium text-[16px] leading-[1.65] py-[13px] px-[24px] min-w-[180px] rounded-[13px] text-center whitespace-nowrap"
              >
                Lihat koleksi
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
