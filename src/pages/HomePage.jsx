import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import FilosofiSection from '../components/FilosofiSection'
import MotifSection from '../components/MotifSection'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'

const HomePage = () => {
  return (
    <div className="bg-[#fafbf7] min-h-screen w-full flex flex-col">
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <FilosofiSection />
        <MotifSection />
        <CTASection />
      </main>
      <Footer copyrightText="© 2026 Nayowa. Kenali batik Papua." />
    </div>
  )
}

export default HomePage
