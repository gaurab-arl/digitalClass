import { useRef } from 'react'
import Contact from './Contact'
import Footer from './Footer'
import Hero from './Hero'
import Navbar from './Navbar'
import Responsibilities from './Responsibilities'
import Setup from './Setup'
import StudyDemo from './StudyDemo'
import Workspaces from './Workspaces'
import { useLandingMotion } from './useLandingMotion'

/** The landing page is always light, because the hero art is. */
export default function LandingPage() {
  const page = useRef<HTMLDivElement>(null)
  useLandingMotion(page)
  return (
    <div ref={page} data-theme="light" className="brand flow-root overflow-clip bg-surface text-body">
      <Navbar />
      <main>
        <Hero />
        <StudyDemo />
        <Workspaces />
        <Responsibilities />
        <Setup />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
