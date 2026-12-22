import { useCallback, useState } from 'react'
import About from '../components/About'
import CityExperience from '../components/CityExperience'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import Hero3D from '../components/Hero3D'
import LoadingScreen from '../components/LoadingScreen'
import Navbar from '../components/Navbar'
import OwnerSection from '../components/OwnerSection'
import Process from '../components/Process'
import Projects from '../components/Projects'
import QuickBar from '../components/QuickBar'
import Services from '../components/Services'
import Testimonials from '../components/Testimonials'
import WhyChooseUs from '../components/WhyChooseUs'

export default function Home() {
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const start = useCallback(() => setReady(true), [])
  return (
    <>
      <LoadingScreen progress={progress} onDone={start} />
      <a href="#main" className="fixed left-4 top-4 z-[95] -translate-y-24 bg-gold px-5 py-3 font-semibold text-midnight focus:translate-y-0">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero3D started={ready} onProgress={setProgress} />
        <About />
        <Services />
        <Projects />
        <CityExperience />
        <Process />
        <WhyChooseUs />
        <OwnerSection />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <QuickBar />
    </>
  )
}
