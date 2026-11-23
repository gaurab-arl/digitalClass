import { useCallback, useState } from 'react'
import { Footer, Navbar } from './landingpage/NavFooter'
import Hero from './landingpage/Hero'
import Services from './landingpage/Services'
import About from './landingpage/About'
import Contact from './landingpage/Contact'
import DemoModal from './landingpage/DemoModal'

function LandingPage() {
  const [demoOpen, setDemoOpen] = useState(false)
  const closeDemo = useCallback(() => setDemoOpen(false), [])

  return (
    <div className="min-h-screen overflow-clip bg-gradient-to-br from-[#F4F5FF] via-[#EAE8FF] to-[#DDE2FA] text-[#1b1744] [font-family:'Plus_Jakarta_Sans','DM_Sans',sans-serif]">
      <main className="relative isolate h-full">
        <Navbar />
        <Hero onWatchDemo={() => setDemoOpen(true)} />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      {demoOpen && <DemoModal onClose={closeDemo} />}
    </div>
  )
}

export default LandingPage
