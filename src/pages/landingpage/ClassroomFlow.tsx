import { useEffect, useRef } from 'react'
import { CheckCircle2, Clock, Sparkles, TrendingUp } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { eyebrowClass, h2Class, leadClass, sectionClass } from './styles'

gsap.registerPlugin(ScrollTrigger)

const flowSteps = [
  {
    step: '01',
    title: 'Morning roll call & live timetable',
    detail: 'Teachers mark attendance in seconds while parents and HODs see live eligibility thresholds.',
    progress: 92,
    tag: '92% campus attendance',
    icon: Clock,
  },
  {
    step: '02',
    title: 'Structured class stream & submissions',
    detail: 'Every subject card groups notes, deadlines, and graded feedback without hunting through chat threads.',
    progress: 84,
    tag: '84% on-time coursework',
    icon: CheckCircle2,
  },
  {
    step: '03',
    title: 'AI study companion for sticky topics',
    detail: 'Students turn lecture notes into practice quizzes and revision roadmaps tailored to their semester.',
    progress: 78,
    tag: '3x faster exam prep',
    icon: Sparkles,
  },
]

export default function ClassroomFlow() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-flow-text]',
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 76%', once: true },
        },
      )

      gsap.fromTo(
        '[data-flow-card]',
        { x: 40, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-flow-list]', start: 'top 80%', once: true },
        },
      )

      gsap.utils.toArray<HTMLElement>('[data-flow-bar]').forEach(bar => {
        const target = bar.dataset.progress || '80'
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: `${target}%`,
            duration: 1.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: bar, start: 'top 86%', once: true },
          },
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 max-[760px]:py-12">
      <div className={`${sectionClass} rounded-[32px] border border-white/90 bg-gradient-to-br from-white/95 via-[#F3F4FF]/95 to-[#FDE4D8]/45 p-10 shadow-[0_24px_60px_rgba(22,25,51,0.07)] max-[760px]:p-6`}>
        <div className="grid grid-cols-[.9fr_1.1fr] items-center gap-12 max-[980px]:grid-cols-1 max-[980px]:gap-8">
          <div>
            <span data-flow-text className={eyebrowClass}>
              <TrendingUp size={14} /> Daily academic flow
            </span>
            <h2 data-flow-text className={h2Class}>
              From morning bell to <span className="text-[#6E7BF2]">evening revision.</span>
            </h2>
            <p data-flow-text className={leadClass}>
              Clear typography, calm twilight surfaces, and instant status bars make it obvious what needs attention next.
            </p>

            <div
              data-flow-text
              className="mt-7 grid grid-cols-2 gap-3.5 max-[480px]:grid-cols-1"
            >
              <div className="rounded-2xl border border-[#E1E4F3] bg-white p-4">
                <strong className="block [font-family:'Manrope',sans-serif] text-2xl font-extrabold text-[#161933]">5 roles</strong>
                <span className="text-xs text-[#555C78]">Unified on one design system</span>
              </div>
              <div className="rounded-2xl border border-[#E1E4F3] bg-white p-4">
                <strong className="block [font-family:'Manrope',sans-serif] text-2xl font-extrabold text-[#6E7BF2]">Zero clutter</strong>
                <span className="text-xs text-[#555C78]">Classroom-first hierarchy</span>
              </div>
            </div>
          </div>

          <div data-flow-list className="grid gap-4">
            {flowSteps.map(({ step, title, detail, progress, tag, icon: Icon }) => (
              <article
                key={step}
                data-flow-card
                className="rounded-2xl border border-[#E1E4F3] bg-white p-5 shadow-[0_10px_28px_rgba(22,25,51,0.05)] transition hover:border-[#7686F5]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EEF0FF] text-[#6E7BF2]">
                      <Icon size={19} />
                    </span>
                    <div>
                      <span className="text-[10px] font-extrabold tracking-[0.08em] text-[#6E7BF2] uppercase">Step {step}</span>
                      <h3 className="m-0 [font-family:'Manrope',sans-serif] text-base font-extrabold text-[#161933]">{title}</h3>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#F3F4FF] px-3 py-1 text-[11px] font-bold text-[#4D588D]">
                    {tag}
                  </span>
                </div>
                <p className="mt-2.5 mb-3.5 text-sm leading-[1.55] text-[#555C78]">{detail}</p>
                <div className="h-2 overflow-hidden rounded-full bg-[#EEF0FF]">
                  <div
                    data-flow-bar
                    data-progress={progress}
                    className="h-full rounded-full bg-gradient-to-r from-[#4D588D] to-[#7686F5]"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
