import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import FilosofiSection from '../components/FilosofiSection'
import MotifSection from '../components/MotifSection'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'

const HomePage = () => (
  <div className="min-h-screen">
    <Navbar />
    <main>
      <Hero />
      <FilosofiSection />
      <MotifSection />
      <CTASection />
    </main>
    <Footer />
  </div>
)

export default HomePage
