import { useState } from 'react'
import { ArrowRight, Check, Clock, Mail, MessageCircle, ShieldCheck } from 'lucide-react'
import { buttonClass, fieldClass, sectionClass } from './styles'

const infoItems = [
  { icon: Mail, label: 'Email us', value: 'hello@digitalclass.app' },
]

function ContactIllustration() {
  return (
    <svg viewBox="0 0 360 250" className="mx-auto block h-auto w-full max-w-[340px]" role="img" aria-label="Illustration of an envelope and a paper plane">
      {/* clouds */}
      <g fill="#fff" fillOpacity=".14">
        <ellipse cx="70" cy="60" rx="38" ry="14" />
        <ellipse cx="96" cy="52" rx="26" ry="14" />
        <ellipse cx="300" cy="170" rx="34" ry="12" />
        <ellipse cx="322" cy="163" rx="20" ry="11" />
      </g>

      {/* dotted flight path */}
      <path d="M150 128 C 170 40, 250 40, 262 70" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />

      {/* paper plane */}
      <g transform="translate(250 38) rotate(14)">
        <path d="M0 22 L72 0 L46 62 L33 38 Z" fill="#fff" />
        <path d="M33 38 L72 0 L22 30 Z" fill="#d9d5ff" />
        <path d="M33 38 L40 56 L46 62" fill="none" stroke="#b9b3f5" strokeWidth="2" strokeLinejoin="round" />
      </g>

      {/* chat bubble */}
      <g transform="translate(34 102)">
        <rect width="82" height="48" rx="16" fill="#fff" fillOpacity=".95" />
        <path d="M18 46 L12 62 L36 47 Z" fill="#fff" fillOpacity=".95" />
        <circle cx="26" cy="24" r="5" fill="#8b84ff" />
        <circle cx="41" cy="24" r="5" fill="#a9a3ff" />
        <circle cx="56" cy="24" r="5" fill="#c9c5ff" />
      </g>

      {/* envelope */}
      <g transform="translate(112 118)">
        <rect x="6" y="14" width="190" height="112" rx="16" fill="#000" fillOpacity=".12" />
        <rect y="6" width="190" height="112" rx="16" fill="#fff" />
        <path d="M0 22 Q0 6 16 6 H174 Q190 6 190 22 L103 78 Q95 83 87 78 Z" fill="#ece9ff" />
        <path d="M6 112 L74 62 M184 112 L116 62" stroke="#e1deff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="95" cy="62" r="14" fill="#5148e6" />
        <path d="M89 62.5 l4.5 4.5 l8-9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* sparkles */}
      <g fill="#ffd66b">
        <path d="M320 40 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
        <path d="M46 196 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4 Z" />
        <path d="M300 214 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" />
      </g>
    </svg>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section className={`${sectionClass} mb-20`} id="contact">
      <div className="grid grid-cols-[.92fr_1.08fr] overflow-hidden rounded-[32px] border border-white/90 bg-white/90 shadow-[0_28px_64px_rgba(80,70,160,.14)] max-[900px]:grid-cols-1">
        {/* Left: info + illustration */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#6a62f0] via-[#5148e6] to-[#3b33c9] p-9 text-white max-[560px]:p-6">
          <span className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-white/15 blur-3xl" aria-hidden="true" />
          <span className="pointer-events-none absolute -bottom-28 -left-16 size-64 rounded-full bg-[#ffd66b]/20 blur-3xl" aria-hidden="true" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-white/80"><Mail size={16} /> Contact</span>
            <h2 className="mt-3 mb-0 text-[clamp(30px,3.6vw,42px)] leading-[1.08] font-extrabold tracking-[-.04em]">
              Bring this classroom to your school.
            </h2>
            <p className="mt-3.5 mb-0 max-w-[400px] text-[15px] leading-[1.65] text-white/80">
              Tell us a little about you and what your school needs. We will get back with a walkthrough.
            </p>

            <div className="mt-7">
              <ContactIllustration />
            </div>

            <ul className="m-0 mt-7 grid list-none gap-3 p-0">
              {infoItems.map(({ icon: Icon, label, value }) => (
                <li className="flex items-center gap-3.5 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm" key={label}>
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/15"><Icon size={18} /></span>
                  <div>
                    <small className="block text-xs text-white/65">{label}</small>
                    <strong className="block text-sm font-semibold">{value}</strong>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: form */}
        <div className="flex flex-col justify-center p-9 max-[560px]:p-6">
          {sent ? (
            <div className="grid place-items-center gap-3 py-10 text-center" role="status">
              <span className="grid size-16 place-items-center rounded-full bg-[#e5f7ef] text-[#2f9d6e]"><Check size={30} /></span>
              <h3 className="m-0 text-2xl font-extrabold tracking-[-.03em] text-[#1b1744]">Request noted</h3>
              <p className="m-0 max-w-[340px] text-sm leading-[1.6] text-[#6d6890]">
                Thanks! This demo kept your note in the browser only. Nothing was sent to a server.
              </p>
              <button className={`${buttonClass} mt-2`} type="button" onClick={() => setSent(false)}>
                Send another note
              </button>
            </div>
          ) : (
            <form className="grid gap-4" onSubmit={event => { event.preventDefault(); setSent(true) }}>
              <div>
                <h3 className="m-0 text-2xl font-extrabold tracking-[-.03em] text-[#1b1744]">Send us a note</h3>
                <p className="mt-1.5 mb-0 text-sm text-[#7a7696]">Fill this in and we will take it from there.</p>
              </div>

              <div className="grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">
                <label className="grid gap-1.5 text-[13px] font-bold text-[#514d70]">
                  Your name
                  <input className={fieldClass} required name="name" placeholder="Full name" autoComplete="name" />
                </label>
                <label className="grid gap-1.5 text-[13px] font-bold text-[#514d70]">
                  School email
                  <input className={fieldClass} required type="email" name="email" placeholder="you@school.edu" autoComplete="email" />
                </label>
              </div>

              <label className="grid gap-1.5 text-[13px] font-bold text-[#514d70]">
                I am a
                <select className={fieldClass} name="role" defaultValue="Teacher">
                  <option>Student</option>
                  <option>Teacher</option>
                  <option>School administrator</option>
                  <option>Parent</option>
                </select>
              </label>

              <label className="grid gap-1.5 text-[13px] font-bold text-[#514d70]">
                What should we help with?
                <textarea className={`${fieldClass} min-h-32 resize-y py-3`} required name="message" placeholder="Classes, AI study tools, or a full school workspace" />
              </label>

              <button className={`${buttonClass} min-h-12`} type="submit">
                Send a note <ArrowRight size={15} />
              </button>

              <p className="m-0 flex items-center justify-center gap-1.5 text-xs text-[#8b87a4]">
                <ShieldCheck size={14} /> This preview keeps your note in the browser and does not send it to a server.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact