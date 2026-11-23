import { Link } from 'react-router-dom'
import {
  BookOpen, CalendarDays, ChartNoAxesCombined, Check, LayoutDashboard,
  Mail, Sparkles, UserRound,
} from 'lucide-react'
import { buttonClass, eyebrowClass, h2Class, leadClass, sectionClass } from './styles'

const featureCardClass =
  'grid grid-cols-[46px_1fr] items-center gap-[14px] rounded-[18px] border border-white/[.9] bg-white/[.86] px-[18px] py-4 shadow-[0_10px_28px_rgba(86,74,160,.06)]'

const features = [
  {
    id: 'ai-assistant',
    title: 'AI Study Assistant',
    text: 'Get instant help and personalized study recommendations tied to the class you are actually taking.',
    icon: Sparkles,
    tone: 'bg-[#ece9ff] text-[#5a52e0]',
  },
  {
    id: 'smart-classes',
    title: 'Smart Classes',
    text: 'Organize notes, assignments and live classes effortlessly, so the next deadline is never a surprise.',
    icon: BookOpen,
    tone: 'bg-[#e7f0ff] text-[#3d6fe0]',
  },
  {
    id: 'track-progress',
    title: 'Track Progress',
    text: 'Monitor performance with detailed insights across attendance, quizzes and results.',
    icon: ChartNoAxesCombined,
    tone: 'bg-[#efeaff] text-[#6a4ed8]',
  },
]

function WorkspacePreview() {
  return (
    <div className="relative grid min-h-[460px] place-items-center max-[980px]:min-h-[420px]">
      <span className="absolute top-[8%] right-[6%] size-[280px] rounded-full border-[14px] border-white/55 shadow-[inset_0_0_0_1px_rgba(180,170,240,.25)]" aria-hidden="true" />
      <span className="absolute top-[18%] left-[6%] grid h-10 w-12 place-items-center rounded-2xl bg-white text-[#7d90e8] shadow-[0_12px_28px_rgba(80,70,160,.12)]" aria-hidden="true"><Mail size={18} /></span>
      <span className="absolute top-[4%] right-[8%] grid h-[52px] w-16 rotate-[12deg] place-items-center rounded-2xl bg-white text-[#6a62d8] shadow-[0_12px_28px_rgba(80,70,160,.12)]" aria-hidden="true"><BookOpen size={22} /></span>

      <article className="relative grid w-full max-w-[460px] grid-cols-[64px_1fr] overflow-hidden rounded-[28px] border border-white/[.95] bg-white/[.94] shadow-[0_30px_60px_rgba(86,74,170,.14)] max-[760px]:grid-cols-[52px_1fr]" aria-label="Class workspace preview">
        <div className="flex flex-col items-center gap-4 bg-[linear-gradient(180deg,#f7f6ff,#eef1ff)] py-[22px] text-[#8b87a8]" aria-hidden="true">
          <span className="grid size-[34px] place-items-center rounded-[10px] bg-[#ece9ff] text-[#564ee0]"><LayoutDashboard size={16} /></span>
          <span className="grid size-[34px] place-items-center rounded-[10px]"><BookOpen size={16} /></span>
          <span className="grid size-[34px] place-items-center rounded-[10px]"><CalendarDays size={16} /></span>
          <span className="grid size-[34px] place-items-center rounded-[10px]"><UserRound size={16} /></span>
        </div>

        <div className="px-[22px] pt-[22px] pb-[18px]">
          <div className="flex items-center gap-3">
            <span className="grid size-[42px] place-items-center rounded-xl bg-[#ece9ff] text-[#564ee0]"><BookOpen size={18} /></span>
            <div>
              <strong className="block text-base">Computer Science</strong>
              <small className="text-[12.5px] text-[#7a7696]">Semester VI</small>
            </div>
            <Link className={`${buttonClass} ml-auto min-h-[34px] px-3 text-[12.5px] shadow-none max-[760px]:hidden`} to="/signup">Join Class</Link>
          </div>

          <div className="mt-[18px] mb-2 flex gap-[18px] border-b border-[#efedf6]">
            <span className="border-b-2 border-[#4f46e5] pb-2.5 text-[13px] font-semibold text-[#1b1744]">Assignments</span>
            <span className="pb-2.5 text-[13px] font-semibold text-[#8d89a6]">Tests</span>
            <span className="pb-2.5 text-[13px] font-semibold text-[#8d89a6]">Resources</span>
          </div>

          <div className="grid grid-cols-[36px_1fr_auto] items-center gap-2.5 py-3">
            <span className="grid size-9 place-items-center rounded-[10px] bg-[#e7f0ff] text-[#3c6fe0]"><BookOpen size={16} /></span>
            <div><b className="block text-sm">Database Systems</b><small className="text-xs text-[#7a7696]">Due Nov 28</small></div>
            <Check className="text-[#3caa78]" size={18} />
          </div>
          <div className="grid grid-cols-[36px_1fr_auto] items-center gap-2.5 py-3">
            <span className="grid size-9 place-items-center rounded-[10px] bg-[#f1eaff] text-[#7a4de0]"><Sparkles size={16} /></span>
            <div><b className="block text-sm">AI Quiz</b><small className="text-xs text-[#7a7696]">Due Nov 30</small></div>
          </div>
        </div>
      </article>
    </div>
  )
}

function Services() {
  return (
    <section className={`${sectionClass} grid grid-cols-[.9fr_1.1fr] items-center gap-12 pt-9 pb-20 max-[980px]:grid-cols-1`} id="features">
      <div>
        <span className={eyebrowClass}><Sparkles size={16} /> Powerful Features</span>
        <h2 className={h2Class}>Everything you need for <span className="text-[#4c45d6]">better learning.</span></h2>
        <p className={leadClass}>
          From AI study tools to seamless class management — all in one place. DigitalClass replaces the scramble between notes, deadlines and “where was that file?”
        </p>
        <div className="mt-[26px] grid gap-3">
          {features.map(({ id, title, text, icon: Icon, tone }) => (
            <article className={featureCardClass} id={id} key={id}>
              <span className={`grid size-[46px] place-items-center rounded-[14px] ${tone}`}><Icon size={18} /></span>
              <div>
                <b className="mb-[3px] block text-[15px]">{title}</b>
                <p className="m-0 text-[13.5px] leading-[1.45] text-[#7a7696]">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <WorkspacePreview />
    </section>
  )
}

export default Services
