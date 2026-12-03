import { useCallback, useEffect, useRef, useState } from 'react'
import { Footer, Navbar } from './landingpage/NavFooter'
import Hero from './landingpage/Hero'
import Services from './landingpage/Services'
import RoleShowcase from './landingpage/RoleShowcase'
import ClassroomFlow from './landingpage/ClassroomFlow'
import About from './landingpage/About'
import Contact from './landingpage/Contact'
import DemoModal from './landingpage/DemoModal'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function LandingPage() {
  const [demoOpen, setDemoOpen] = useState(false)
  const pageRef = useRef<HTMLDivElement>(null)
  const closeDemo = useCallback(() => setDemoOpen(false), [])

  useEffect(() => {
    if (!pageRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('[data-home-reveal]')
      sections.forEach((section, index) => {
        gsap.fromTo(
          section.querySelectorAll('[data-home-item]'),
          { y: 32, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            ease: 'power3.out',
            stagger: 0.11,
            scrollTrigger: { trigger: section, start: 'top 78%', once: true },
            delay: index === 0 ? 0.04 : 0,
          },
        )
        const visual = section.querySelector<HTMLElement>('[data-home-image]')
        if (visual) {
          gsap.fromTo(
            visual,
            { scale: 1.06, x: 24 },
            {
              scale: 1,
              x: 0,
              duration: 1.05,
              ease: 'power2.out',
              scrollTrigger: { trigger: section, start: 'top 78%', once: true },
            },
          )
        }
      })
    }, pageRef)
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={pageRef}
      className="min-h-screen overflow-clip bg-gradient-to-br from-[#F3F4FF] via-[#EEF0FF] to-[#E5D9FF] text-[#161933] [font-family:'DM_Sans','Manrope',sans-serif]"
    >
      <main className="relative isolate h-full">
        <Navbar />
        <Hero onWatchDemo={() => setDemoOpen(true)} />
      
        <Services />
        <RoleShowcase />
        <About />
        <ClassroomFlow />
        <Contact />
      </main>
      <Footer />
      {demoOpen && <DemoModal onClose={closeDemo} />}
    </div>
  )
}

export default LandingPage
