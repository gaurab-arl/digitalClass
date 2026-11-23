import { Link } from 'react-router-dom'
import {
  ArrowRight, BookOpen, Building2, Check, GraduationCap, Landmark,
  Layers, Library, School, Sparkles, Zap,
} from 'lucide-react'

import { buttonClass, eyebrowClass, h2Class, leadClass, sectionClass } from './styles'

const partnerIcons = [School, Landmark, Building2, Library, GraduationCap, BookOpen]

const stats = [
  { value: '5K+', label: 'Classes Created', icon: Layers, tone: 'bg-[#e7eeff] text-[#4d6fe0]' },
  { value: '200K+', label: 'Assignments Done', icon: Check, tone: 'bg-[#e5f7ef] text-[#2f9d6e]' },
  { value: '99.9%', label: 'Uptime', icon: Zap, tone: 'bg-[#fff1e4] text-[#e0893d]' },
]

function About() {
  const [featured, ...rest] = stats
  const FeaturedIcon = featured.icon

  return (
    <section
      className={`${sectionClass} grid grid-cols-[.9fr_1.1fr] items-center gap-12 pt-5 pb-[72px] max-[980px]:grid-cols-1`}
      id="about"
    >
      <div>
        <span className={eyebrowClass}><Sparkles size={16} /> About DigitalClass</span>
        <h2 className={h2Class}>Built for students. Designed for the future.</h2>
        <p className={leadClass}>
          Classes, deadlines and study help are usually scattered. DigitalClass brings together learning, collaboration and AI to make education more accessible, engaging and effective.
        </p>
        <Link className={`${buttonClass} mt-[22px] min-h-12 px-5`} to="/signup">
          Learn more <ArrowRight size={16} />
        </Link>

        <div className="mt-9">
          <p className="mt-0 mb-[14px] text-[13px] text-[#8b87a4]">Trusted by leading schools &amp; institutions</p>
          <div className="flex flex-wrap gap-[18px] text-[#b0acc4]" aria-hidden="true">
            {partnerIcons.map((Icon, i) => (
              <span className="grid size-9 place-items-center rounded-[10px] bg-white/55" key={i}><Icon size={18} /></span>
            ))}
          </div>
        </div>
      </div>

      {/* Right side: a real panel so the column never collapses */}
      <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-gradient-to-br from-[#f1efff] via-[#f6f4ff] to-[#e9f0ff] p-6 shadow-[0_24px_60px_-28px_rgba(76,69,214,.4)] max-[980px]:p-4">
        <div
          className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-[#4c45d6]/10 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-10 size-56 rounded-full bg-[#3d6fe0]/10 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative grid gap-4">
          {/* Featured stat */}
          <article className="flex items-center gap-5 rounded-2xl border border-white/80 bg-white/90 p-6 shadow-[0_12px_30px_rgba(70,60,140,.1)]">
            <span className={`grid size-14 shrink-0 place-items-center rounded-2xl ${featured.tone}`}>
              <FeaturedIcon size={26} />
            </span>
            <div>
              <strong className="block text-[44px] leading-none tracking-[-.04em] text-[#1b1744]">{featured.value}</strong>
              <span className="mt-1 block text-sm text-[#7a7696]">{featured.label}</span>
            </div>
          </article>

          {/* Supporting stats */}
          <div className="grid grid-cols-2 gap-4 max-[520px]:grid-cols-1">
            {rest.map(({ value, label, icon: Icon, tone }) => (
              <article
                className="grid grid-cols-[40px_1fr] items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-4 shadow-[0_12px_30px_rgba(70,60,140,.08)]"
                key={label}
              >
                <span className={`grid size-10 place-items-center rounded-xl ${tone}`}><Icon size={18} /></span>
                <div>
                  <strong className="block text-xl tracking-[-.03em] text-[#1b1744]">{value}</strong>
                  <span className="text-xs text-[#7a7696]">{label}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About