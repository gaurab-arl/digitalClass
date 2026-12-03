import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { buttonClass, periwinkleButtonClass, sectionClass } from './styles'

gsap.registerPlugin(ScrollTrigger)

type HeroProps = {
  onWatchDemo: () => void
}

function Hero({ onWatchDemo }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const heroImageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !heroImageRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-stagger]',
        { y: 26, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.78, stagger: 0.11, ease: 'power3.out', delay: 0.08 },
      )

      gsap.to(heroImageRef.current, {
        y: -18,
        scale: 1.03,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.4,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-[620px] max-[980px]:min-h-0 max-[760px]:min-h-[480px]">
      <div className="pointer-events-none absolute inset-x-0 -top-20 bottom-0 z-0" aria-hidden="true">
        <img
          ref={heroImageRef}
          src="/images/hero.png"
          className="absolute inset-0 h-full w-full object-cover object-[center_35%] will-change-transform"
          alt=""
        />
      </div>
      <div className={`${sectionClass} relative z-10 grid min-h-[620px] grid-cols-[.92fr_1.08fr] items-center gap-6 py-[18px] pb-9 max-[980px]:min-h-0 max-[980px]:grid-cols-1 max-[980px]:pt-3 max-[760px]:min-h-[480px] max-[760px]:py-10 max-[520px]:min-h-[460px] max-[520px]:py-8`}>
        <div className="landing-hero-copy">
          <h1
            data-hero-stagger
            className="m-0 max-w-[560px] text-[clamp(46px,5.5vw,72px)] leading-[1.05] font-extrabold tracking-[-.045em] text-[#161933] max-[760px]:text-[44px] max-[400px]:text-[40px]"
          >
            Learn Smarter, Together.
          </h1>
          <p
            data-hero-stagger
            className="mt-[18px] mb-0 max-w-[420px] text-[17px] leading-[1.6] text-[#555C78]"
          >
            An AI-powered classroom for modern education. One place for classes, study help and the work that usually gets lost between tools.
          </p>
          <div
            data-hero-stagger
            className="mt-7 flex items-center gap-3 max-[400px]:flex-wrap max-[400px]:gap-x-3 max-[400px]:gap-y-3"
          >
            <Link className={`${buttonClass} min-h-12 px-6`} to="/signup">
              Start Learning <ArrowRight size={16} />
            </Link>
            <button
              className={`${periwinkleButtonClass} min-h-12 pl-2.5 pr-5`}
              type="button"
              onClick={onWatchDemo}
            >
              <span className="grid size-8 place-items-center rounded-full bg-white text-[#6E7BF2] shadow-[0_4px_12px_rgba(22,25,51,.12)]">
                <Play size={13} fill="currentColor" />
              </span>
              Watch Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
