import { useEffect, useRef } from 'react'
import { BookOpen, Bot, ChartNoAxesCombined } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { h2Class, leadClass, sectionClass } from './styles'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    id: 'ai-assistant',
    title: 'AI Study Assistant',
    text: 'Instant help and study recommendations tied to the class you are actually taking.',
    icon: Bot,
    color: 'text-[#6E7BF2]',
    tint: 'bg-[#EEF0FF]',
  },
  {
    id: 'smart-classes',
    title: 'Smart Classes',
    text: 'Notes, assignments and live classes organized, so the next deadline is never a surprise.',
    icon: BookOpen,
    color: 'text-[#4D588D]',
    tint: 'bg-[#E5D9FF]/60',
  },
  {
    id: 'track-progress',
    title: 'Track Progress',
    text: 'Clear insights across attendance, quizzes and results.',
    icon: ChartNoAxesCombined,
    color: 'text-[#161933]',
    tint: 'bg-[#FDE4D8]/70',
  },
]

function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const cloudLayerRef = useRef<HTMLDivElement>(null)
  const hatRef = useRef<HTMLDivElement>(null)
  const hatImgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !cloudLayerRef.current || !hatRef.current || !hatImgRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.to(cloudLayerRef.current, {
        y: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'top top',
          scrub: 1.4,
        },
      })

      // Left side: heading block and feature cards rise in one after another.
      gsap.fromTo(
        '[data-reveal]',
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        },
      )

      // Slow, scroll-linked arrival: the hat drifts in from the far right
      // and settles at the center of the right side.
      gsap.fromTo(
        hatRef.current,
        { xPercent: 90, yPercent: -45, rotate: 28, opacity: 0, scale: 0.75 },
        {
          xPercent: 0,
          yPercent: 0,
          rotate: -6,
          opacity: 1,
          scale: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'center 55%',
            scrub: 1.8,
          },
        },
      )

      // Gentle idle float (on the inner image so it doesn't fight the scroll tween).
      gsap.to(hatImgRef.current, {
        y: -14,
        rotate: 3,
        duration: 2.6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative isolate pt-[calc(25.72vw-24px)] pb-24 max-[520px]:pt-[calc(25.72vw-16px)] max-[520px]:pb-14"
      id="features"
    >
      <div
        ref={cloudLayerRef}
        className="pointer-events-none absolute inset-x-0 -top-[12.86vw] z-0 select-none"
        aria-hidden="true"
      >
        <img
          src="/images/cloud.png"
          alt=""
          className="block h-auto -translate-y-8 w-full opacity-90 [mask-image:linear-gradient(to_bottom,transparent_0%,black_18%,black_78%,transparent_100%)]"
        />
      </div>

      <div className={`${sectionClass} relative z-10 grid grid-cols-[1fr_1fr] items-center gap-14 max-[980px]:grid-cols-1 max-[980px]:gap-9 max-[520px]:gap-6`}>
        <div>
          

          <h2 data-reveal className={`${h2Class} mt-4`}>
            Everything you need for <span className="text-[#6E7BF2]">better learning.</span>
          </h2>
          <p data-reveal className={`${leadClass} max-w-[520px]`}>
            From AI study tools to seamless class management, all in one place.
          </p>

          <ul className="m-0 mt-8 flex list-none flex-col gap-3 p-0">
            {features.map(({ id, title, text, icon: Icon, color, tint }) => (
              <li
                id={id}
                key={id}
                data-reveal
                className="group flex items-center gap-4 rounded-2xl border border-[#E1E4F3] bg-white/85 p-4 shadow-[0_10px_28px_-16px_rgba(22,25,51,0.18)] backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-[#7686F5] hover:shadow-[0_16px_34px_-16px_rgba(110,123,242,0.3)]"
              >
                <div className={`grid size-12 shrink-0 place-items-center rounded-xl ${tint} transition duration-300 group-hover:scale-105`}>
                  <Icon className={color} size={22} strokeWidth={1.9} />
                </div>
                <div>
                  <b className="block text-[15px] text-[#1b1744]">{title}</b>
                  <p className="m-0 mt-0.5 max-w-[420px] text-[13.5px] leading-[1.55] text-[#6d6890]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right side: just the animated hat */}
        <div className="grid min-h-[400px] place-items-center max-[980px]:min-h-[320px] max-[520px]:min-h-[260px]">
          <div ref={hatRef} className="will-change-transform">
            <img
              ref={hatImgRef}
              src="/images/hat.png"
              alt="Graduation hat"
              className="block w-[min(380px,80vw)] select-none"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
