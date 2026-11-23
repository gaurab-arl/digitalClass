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
  return (
    <section className={`${sectionClass} grid grid-cols-[.9fr_1.1fr] items-center gap-9 pt-5 pb-[72px] max-[980px]:grid-cols-1`} id="about">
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
          <p className="mt-0 mb-[14px] text-[13px] text-[#8b87a4]">Trusted by leading schools & institutions</p>
          <div className="flex gap-[18px] text-[#b0acc4]" aria-hidden="true">
            {partnerIcons.map((Icon, i) => (
              <span className="grid size-9 place-items-center rounded-[10px] bg-white/55" key={i}><Icon size={18} /></span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute top-[16%] right-[2%] grid w-[min(230px,46%)] gap-3 max-[980px]:static max-[980px]:mt-[-40px] max-[980px]:w-full max-[980px]:px-3 max-[980px]:pb-3">
          {stats.map(({ value, label, icon: Icon, tone }) => (
            <article className="grid grid-cols-[40px_1fr] items-center gap-2.5 rounded-2xl border border-white/80 bg-white/[.94] px-3.5 py-3 shadow-[0_12px_30px_rgba(70,60,140,.1)]" key={label}>
              <span className={`grid size-10 place-items-center rounded-xl ${tone}`}><Icon size={18} /></span>
              <div>
                <strong className="block text-base tracking-[-.03em]">{value}</strong>
                <span className="text-xs text-[#7a7696]">{label}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
