import { Link } from 'react-router-dom'
import { USE_MOCKS } from '@/lib/api'
import { darkButton, lightButton, section } from './styles'

export default function Hero() {
  return (
    <section className="relative -mt-19 min-h-[720px] bg-linear-to-br from-[#f3f4ff] via-[#eef0ff] to-[#e5d9ff] pt-19 text-[#474e74] max-md:min-h-0">
      <img data-motion="hero" src="/images/hero.webp" alt="" fetchPriority="high" className="absolute inset-x-0 top-0 h-full w-full object-cover object-[center_35%] max-md:static max-md:h-72 max-md:object-[80%_30%]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-surface max-md:hidden" />
      <div className={`${section} relative flex min-h-[600px] flex-col justify-center max-md:min-h-0 max-md:pt-4 max-md:pb-12`}>
        <h1 className="text-night max-w-[11ch] text-5xl leading-[1.02] sm:text-7xl">Learn smarter, together.</h1>
        <p className="mt-5 max-w-[40ch] text-lg leading-relaxed font-medium">Your college’s classes and records in one place, with an AI study assistant that works from your own notes.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/signup" className={darkButton}>Get started</Link>
          <Link to="/login" className={lightButton}>{USE_MOCKS ? 'Try the demo' : 'Sign in'}</Link>
        </div>
      </div>
    </section>
  )
}
