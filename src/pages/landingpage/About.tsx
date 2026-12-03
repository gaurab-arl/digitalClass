import { useEffect, useRef } from 'react'
import {
  ArrowRight, BookOpen, Building2, GraduationCap, Landmark,
  Library, School, Sparkles,
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { eyebrowClass, h2Class, leadClass, sectionClass } from './styles'

gsap.registerPlugin(ScrollTrigger)

const partnerIcons = [School, Landmark, Building2, Library, GraduationCap, BookOpen]

function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const cardImgRef = useRef<HTMLImageElement>(null)
  const baseRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !cardRef.current || !cardImgRef.current || !baseRef.current) return

    // Final resting pose: card centered above the base, tilted -30deg.
    gsap.set(cardRef.current, { xPercent: -50, rotate: -30 })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      })

      // The base eases in without moving position; the card glides down from
      // the upper right and settles smoothly onto it (no bounce).
      tl.fromTo(
        baseRef.current,
        {
          y: -10,
          opacity: 0,
          scale: 0.94,
          transformOrigin: '50% 100%',
        },
        {
          y: -45,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: 'power2.out',
        },
      )

      // Soft idle hover on the card image only, so the base stays resting.
      gsap.to(cardImgRef.current, {
        y: -8,
        rotate: 1.5,
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.8,
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`${sectionClass} grid grid-cols-[.9fr_1.1fr] items-center gap-12 pt-5 pb-[72px] max-[980px]:grid-cols-1 max-[980px]:gap-8 max-[520px]:gap-6 max-[520px]:pb-12`}
      id="about"
      data-home-reveal
    >
      <div data-home-item>
        <span className={eyebrowClass}><Sparkles size={16} /> About DigitalClass</span>
        <h2 className={h2Class}>Built for students. Designed for the future.</h2>
        <p className={leadClass}>
          Classes, deadlines and study help are usually scattered. DigitalClass brings together learning, collaboration and AI to make education more accessible, engaging and effective.
        </p>

        <a
          href="#features"
          className="group mt-7 inline-flex items-center gap-3 rounded-full border border-[#E1E4F3] bg-white/90 py-1.5 pr-1.5 pl-5 text-[15px] font-semibold text-[#161933] shadow-[0_8px_22px_-12px_rgba(22,25,51,.25)] backdrop-blur transition duration-300 hover:border-[#161933] hover:bg-[#161933] hover:text-white"
        >
          Learn more
          <span className="grid size-9 place-items-center rounded-full bg-[#6E7BF2] text-white transition duration-300 group-hover:bg-white group-hover:text-[#161933]">
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </a>

        <div className="mt-10 flex items-center gap-4 max-[520px]:flex-col max-[520px]:items-start">
          <div className="flex -space-x-2" aria-hidden="true">
            {partnerIcons.map((Icon, i) => (
              <span
                className="grid size-10 place-items-center rounded-full border-2 border-[#EEF0FF] bg-white text-[#6E7BF2] shadow-[0_6px_14px_-8px_rgba(22,25,51,.25)]"
                key={i}
              >
                <Icon size={17} strokeWidth={1.9} />
              </span>
            ))}
          </div>
          <p className="m-0 max-w-[220px] text-[13px] leading-[1.5] text-[#555C78]">
            Trusted by leading schools &amp; institutions
          </p>
        </div>
      </div>

      {/* Right side: base rests at the bottom, tilted card floats above it */}
      <div data-home-image className="relative mx-auto w-full max-w-[560px] max-[980px]:max-w-[440px]">
        <img
          ref={baseRef}
          src="/images/part1.png"
          alt=""
          className="relative -top-[2%] z-0 block h-auto w-full select-none"
          draggable={false}
        />
        {/* Position the card over the base; adjust w-[52%] to change its size. */}
        <div
          ref={cardRef}
          className="absolute top-[30%] left-1/2 z-10 w-[52%] max-[520px]:w-[58%] will-change-transform"
        >
          <img
            ref={cardImgRef}
            src="/images/part2.png"
            alt="DigitalClass card"
            className="block h-auto w-full select-none drop-shadow-[0_24px_28px_rgba(70,60,140,.25)]"
            draggable={false}
          />
        </div>
      </div>
    </section>
  )
}

export default About
