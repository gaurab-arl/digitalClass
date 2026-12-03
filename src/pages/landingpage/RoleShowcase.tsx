import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpenCheck, Building2, GraduationCap, ShieldCheck, Users } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { eyebrowClass, h2Class, leadClass, sectionClass } from './styles'

gsap.registerPlugin(ScrollTrigger)

const roles = [
  {
    id: 'student',
    tag: 'Student Workspace',
    title: 'Classes, AI study space & deadlines',
    desc: 'See today’s schedule, submit coursework, practice with AI quizzes, and track attendance in one calm stream.',
    metric: '91% attendance · 4 tasks due',
    accent: 'from-[#161933] to-[#4D588D]',
    icon: GraduationCap,
    image: '/images/dashboard-reference.png',
  },
  {
    id: 'teacher',
    tag: 'Teacher Desk',
    title: 'Attendance, grading & class notes',
    desc: 'Launch your next class in one click, mark roll call fast, grade submissions, and post study notes.',
    metric: '18 submissions waiting review',
    accent: 'from-[#4D588D] to-[#6E7BF2]',
    icon: BookOpenCheck,
    image: '/images/classwise-reference.png',
  },
  {
    id: 'parent',
    tag: 'Guardian Portal',
    title: 'Real-time progress, fees & alerts',
    desc: 'Switch between children seamlessly, inspect subject-level attendance, exam schedules, and fee receipts.',
    metric: '2 children · Live academic sync',
    accent: 'from-[#2D3561] to-[#7C8CF8]',
    icon: Users,
    image: '/images/dashboard-reference.png',
  },
  {
    id: 'hod',
    tag: 'Department Office',
    title: 'Faculty load, syllabus & timetable',
    desc: 'Spot attendance shortages early, confirm teaching loads, and resolve room or instructor clashes.',
    metric: 'CS Dept · 100% syllabus visibility',
    accent: 'from-[#1E2240] to-[#636FA4]',
    icon: Building2,
    image: '/images/classwise-reference.png',
  },
  {
    id: 'admin',
    tag: 'School Administration',
    title: 'Admissions, finance & campus-wide reports',
    desc: 'Monitor enrollment distribution, fee collection, examinations, and user roles from one command center.',
    metric: '1,240+ active learners',
    accent: 'from-[#14162E] to-[#4D588D]',
    icon: ShieldCheck,
    image: '/images/dashboard-reference.png',
  },
]

export default function RoleShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-role-card]')

      gsap.fromTo(
        '[data-role-heading]',
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        },
      )

      // Horizontal scroll-linked drift on desktop
      if (window.innerWidth > 900) {
        gsap.fromTo(
          trackRef.current,
          { x: 40 },
          {
            x: -220,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              end: 'bottom 20%',
              scrub: 1.3,
            },
          },
        )
      }

      gsap.fromTo(
        cards,
        { y: 36, autoAlpha: 0, scale: 0.96 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: { trigger: trackRef.current, start: 'top 82%', once: true },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="overflow-hidden py-20 max-[760px]:py-12" id="workspaces">
      <div className={sectionClass}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span data-role-heading className={eyebrowClass}>Role-based workspaces</span>
            <h2 data-role-heading className={h2Class}>
              Five workspaces. <span className="text-[#6E7BF2]">One shared rhythm.</span>
            </h2>
          </div>
          <p data-role-heading className={`${leadClass} max-w-[420px]`}>
            Every student, teacher, parent, department head, and administrator gets a tailored Classroom-style view.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-10 w-[min(1280px,calc(100%-32px))] overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-5 px-4 pb-4 max-[900px]:grid max-[900px]:grid-cols-1 max-[900px]:px-0"
        >
          {roles.map(({ id, tag, title, desc, metric, accent, icon: Icon, image }) => (
            <article
              key={id}
              data-role-card
              className="group flex w-[340px] shrink-0 flex-col overflow-hidden rounded-[22px] border border-[#E1E4F3] bg-white shadow-[0_14px_36px_rgba(22,25,51,0.07)] transition duration-300 hover:-translate-y-1.5 hover:border-[#7686F5] hover:shadow-[0_22px_48px_rgba(22,25,51,0.12)] max-[900px]:w-full"
            >
              <div className={`relative bg-gradient-to-br ${accent} p-5 text-white`}>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-[0.04em] backdrop-blur">
                    {tag}
                  </span>
                  <span className="grid size-9 place-items-center rounded-xl bg-white/15">
                    <Icon size={18} />
                  </span>
                </div>
                <h3 className="mt-4 mb-1 [font-family:'Manrope',sans-serif] text-lg leading-[1.25] font-extrabold">
                  {title}
                </h3>
                <small className="text-xs text-[#EEF0FF]/80">{metric}</small>
              </div>

              <div className="relative h-36 overflow-hidden border-b border-[#E1E4F3] bg-[#EEF0FF]">
                <img
                  src={image}
                  alt={`${tag} preview`}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <p className="m-0 text-sm leading-[1.6] text-[#555C78]">{desc}</p>
                <Link
                  to={`/app/${id}`}
                  className="inline-flex items-center justify-between rounded-full bg-[#EEF0FF] px-4 py-2.5 text-xs font-bold text-[#161933] transition group-hover:bg-[#161933] group-hover:text-white"
                >
                  Open {id} workspace <ArrowUpRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
