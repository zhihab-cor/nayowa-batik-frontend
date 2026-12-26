import imgIlustrasiTarian from '../assets/figma/f61b55615628894d.png'
import imgOrnamenCerita from '../assets/figma/9c005e5a9bdcc6e2.svg'
import imgBurung from '../assets/figma/6693b07398f177ac.png'
import imgTifa from '../assets/figma/4c3f1d706eee582d.png'
import imgMaskotTengah from '../assets/figma/0e3d01b6b4af9cf2.png'
import imgNoken from '../assets/figma/f71198b41524dcb1.png'
import imgMahkota from '../assets/figma/7f228681cadf66ff.png'

const LEFT_SYMBOLS = [
  {
    title: 'Burung cendrawasih',
    desc: 'Simbol keindahan alam dan kebanggaan Papua.',
    img: imgBurung,
    wClass: 'w-[38px] h-[54px]',
  },
  {
    title: 'Tifa',
    desc: 'Iramanya menyatukan dan menjadi tanda penghormatan.',
    img: imgTifa,
    wClass: 'w-[31px] h-[54px]',
  },
]

const RIGHT_SYMBOLS = [
  {
    title: 'Noken',
    desc: 'Lambang tanggung jawab dan identitas.',
    img: imgNoken,
    wClass: 'w-[34px] h-[54px]',
  },
  {
    title: 'Mahkota bulu',
    desc: 'Lambang jati diri dan kebanggaan budaya.',
    img: imgMahkota,
    wClass: 'w-[44px] h-[39px]',
  },
]

const FilosofiSection = () => {
  const scrollToFilosofi = (e) => {
    e.preventDefault()
    const el = document.getElementById('filosofi')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Cerita batik Papua */}
      <section id="cerita-papua" className="relative w-full bg-[#f1f5ee] overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
          <img alt="" src={imgOrnamenCerita} className="absolute inset-0 size-full object-cover max-w-none" />
        </div>

        <div className="figma-container figma-px py-[64px] lg:py-[88px] flex flex-col lg:flex-row items-center gap-[40px] xl:gap-[80px] relative z-10">
          <div className="bg-[#fffefc] p-[20px] sm:p-[24px] rounded-[26px] figma-card-shadow flex flex-col gap-[14px] items-center w-full max-w-[520px] shrink-0">
            <div className="relative w-full max-w-[410px] aspect-[410/401] overflow-hidden pointer-events-none">
              <img
                alt="Tari dan busana tradisional Papua"
                src={imgIlustrasiTarian}
                className="absolute h-[213.76%] left-[-264.84%] top-[-42.52%] w-[437.67%] max-w-none"
              />
            </div>
            <p className="text-[13px] leading-[1.65] text-[#6f5d4d] text-center">
              Tari dan busana tradisional Papua.
            </p>
          </div>

          <div className="flex flex-col gap-[22px] items-start w-full lg:flex-1">
            <h2 className="font-playfair font-semibold text-[#292b24] text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.2] tracking-[-0.02em]">
              Cerita Papua di balik motif batik
            </h2>
            <p className="text-[#6f5d4d] text-[15px] sm:text-[16px] leading-[1.65]">
              Burung cenderawasih, alat musik tifa, dan ukiran Asmat menginspirasi motif batik Papua. Di Nayowa, kamu bisa kenali asal tiap motif dan mencobanya lewat Augmented Reality.
            </p>
            <a
              href="#filosofi"
              onClick={scrollToFilosofi}
              className="font-medium text-[#28604b] text-[15px] leading-[1.65] hover:underline"
            >
              Kenali Nayowa →
            </a>
          </div>
        </div>
      </section>

      {/* Filosofi Nayowa */}
      <section id="filosofi" className="w-full bg-[#fafbf7]">
        <div className="figma-container figma-px py-[64px] lg:py-[88px] flex flex-col gap-[40px] lg:gap-[48px]">
          <div className="flex flex-col gap-[14px] items-center text-center w-full">
            <p className="font-medium text-[#28604b] text-[12px] tracking-[0.7px] leading-[1.5]">
              FILOSOFI NAYOWA
            </p>
            <h2 className="font-playfair font-semibold text-[#292b24] text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.2] tracking-[-0.02em]">
              Kenali Nayowa, maskot batik Papua
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,450px)_auto_minmax(0,450px)] items-center justify-between gap-[24px] xl:gap-[32px] w-full">
            <div className="flex flex-col gap-[20px] w-full">
              {LEFT_SYMBOLS.map((item) => (
                <div
                  key={item.title}
                  className="bg-[#fffefc] rounded-[22px] px-[22px] py-[24px] min-h-[132px] figma-card-shadow flex items-center gap-[18px]"
                >
                  <div className={`${item.wClass} relative shrink-0`}>
                    <img alt={item.title} src={item.img} className="absolute inset-0 size-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-[8px] flex-1 min-w-0">
                    <h3 className="font-manrope font-bold text-[#292b24] text-[18px] leading-[1.2] tracking-[-0.01em]">
                      {item.title}
                    </h3>
                    <p className="text-[#6f5d4d] text-[14px] leading-[1.65]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="w-[210px] sm:w-[247px] h-[252px] sm:h-[296px] mx-auto relative overflow-hidden shrink-0">
              <img
                alt="Ilustrasi maskot Nayowa"
                src={imgMaskotTengah}
                className="absolute h-full left-[-11.74%] top-0 w-[119.68%] max-w-none"
              />
            </div>

            <div className="flex flex-col gap-[20px] w-full">
              {RIGHT_SYMBOLS.map((item) => (
                <div
                  key={item.title}
                  className="bg-[#fffefc] rounded-[22px] px-[22px] py-[24px] min-h-[132px] figma-card-shadow flex items-center gap-[18px]"
                >
                  <div className={`${item.wClass} relative shrink-0`}>
                    <img alt={item.title} src={item.img} className="absolute inset-0 size-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-[8px] flex-1 min-w-0">
                    <h3 className="font-manrope font-bold text-[#292b24] text-[18px] leading-[1.2] tracking-[-0.01em]">
                      {item.title}
                    </h3>
                    <p className="text-[#6f5d4d] text-[14px] leading-[1.65]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default FilosofiSection
