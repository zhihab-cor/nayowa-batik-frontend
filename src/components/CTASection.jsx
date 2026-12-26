import { NavLink } from '../router'
import imgBelahKetupat from '../assets/figma/ec25432d9bd3be6f.svg'
import imgPolaTepiKanan from '../assets/figma/853bdc8375ac868a.svg'
import imgPolaTepiKiri from '../assets/figma/19fd178e6f90e4aa.svg'

const STEPS = [
  {
    num: '01',
    title: 'Izinkan akses kamera',
    desc: 'Buka Coba AR dan izinkan akses kamera. Cari tempat yang terang.',
  },
  {
    num: '02',
    title: 'Pilih motif',
    desc: 'Pilih salah satu dari empat motif batik Papua.',
  },
  {
    num: '03',
    title: 'Lihat tampilannya',
    desc: 'Berdiri di depan kamera untuk melihat motifnya. Coba motif lain kalau mau.',
  },
]

const FAQS = [
  {
    q: 'Bagaimana cara kerja fitur Coba AR?',
    a: 'AR menampilkan simulasi motif batik pada tubuhmu lewat kamera.',
  },
  {
    q: 'Perlu instal aplikasi?',
    a: 'Tidak. Buka lewat browser di perangkat berkamera, lalu izinkan akses kamera.',
  },
  {
    q: 'Apakah tampilannya sama dengan kain asli?',
    a: 'Belum tentu. Warna, ukuran motif, dan tampilan kain bisa berbeda tergantung cahaya dan layar.',
  },
  {
    q: 'Bagaimana cara memilih motif?',
    a: 'Mulai dari motif yang menarik buatmu, lalu bandingkan tampilannya lewat AR.',
  },
]

const CTASection = () => {
  return (
    <>
      {/* Cara mencoba batik */}
      <section id="cara-mencoba" className="w-full bg-[#fafbf7]">
        <div className="figma-container figma-px py-[64px] lg:py-[88px] flex flex-col gap-[32px] lg:gap-[40px]">
          <div className="flex flex-col gap-[12px] items-start w-full">
            <h2 className="font-playfair font-semibold text-[#292b24] text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.2] tracking-[-0.02em]">
              Cara mencoba batik lewat AR
            </h2>
            <p className="text-[#6f5d4d] text-[15px] sm:text-[16px] leading-[1.65]">
              Cukup siapkan perangkat berkamera.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px] xl:gap-[24px] w-full">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-[24px] p-[24px] sm:p-[28px] figma-card-shadow flex flex-col gap-[16px] items-start"
              >
                <div className="relative size-[50px] flex items-center justify-center shrink-0">
                  <div aria-hidden="true" className="absolute left-0 top-0 size-[48px]">
                    <img alt="" src={imgBelahKetupat} className="block size-full max-w-none" />
                  </div>
                  <span className="font-manrope font-bold text-[#28604b] text-[16px] leading-[1.2] tracking-[-0.03em] relative z-10">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-manrope font-bold text-[#292b24] text-[22px] sm:text-[24px] leading-[1.2] tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="text-[#6f5d4d] text-[15px] leading-[1.65]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pertanyaan umum */}
      <section id="faq" className="relative w-full bg-[#fafbf7] overflow-hidden">
        <div className="figma-container figma-px py-[64px] lg:py-[88px] flex flex-col lg:flex-row items-start gap-[40px] xl:gap-[80px] relative z-10">
          <div className="flex flex-col gap-[20px] items-start w-full lg:w-[420px] shrink-0">
            <h2 className="font-playfair font-semibold text-[#292b24] text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.2] tracking-[-0.02em]">
              Masih penasaran?
            </h2>
            <p className="text-[#6f5d4d] text-[15px] sm:text-[16px] leading-[1.65]">
              Yang perlu kamu tahu sebelum mencoba AR.
            </p>
          </div>

          <div className="flex flex-col gap-[24px] items-start w-full lg:flex-1">
            {FAQS.map((item) => (
              <div key={item.q} className="flex flex-col gap-[10px] items-start w-full">
                <h3 className="font-manrope font-bold text-[#292b24] text-[18px] sm:text-[19px] leading-[1.2] tracking-[-0.01em]">
                  {item.q}
                </h3>
                <p className="text-[#6f5d4d] text-[15px] leading-[1.65]">
                  {item.a}
                </p>
                <div className="bg-[#d6e1d7] h-px w-full mt-[4px]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ajakan melestarikan budaya */}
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

        <div className="figma-container figma-px py-[56px] lg:py-[68px] flex flex-col gap-[20px] items-center text-center relative z-10">
          <p className="font-medium text-[#28604b] text-[12px] tracking-[0.7px] leading-[1.5]">
            JELAJAH BATIK PAPUA
          </p>
          <h2 className="font-playfair font-semibold text-[#203b30] text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.2] tracking-[-0.02em]">
            Sudah menemukan motif favorit?
          </h2>
          <p className="text-[#465e50] text-[15px] sm:text-[16px] leading-[1.65]">
            Coba motifnya lewat AR atau lihat lagi koleksinya.
          </p>
          <div className="flex flex-col sm:flex-row gap-[14px] sm:gap-[18px] items-center justify-center w-full sm:w-auto mt-[4px]">
            <NavLink
              to="/try-on"
              className="btn-tactile bg-[#28604b] hover:bg-[#1f4f3d] text-white text-[15px] leading-[1.65] px-[20px] py-[14px] rounded-[13px] w-full sm:w-[210px] text-center"
            >
              Coba AR
            </NavLink>
            <NavLink
              to="/batik-collection"
              className="btn-tactile bg-[#d1e5d6] hover:bg-[#c3dcc9] text-[#203b30] font-medium text-[15px] leading-[1.65] px-[20px] py-[14px] rounded-[13px] w-full sm:w-[210px] text-center"
            >
              Lihat koleksi
            </NavLink>
          </div>
        </div>
      </section>
    </>
  )
}

export default CTASection
