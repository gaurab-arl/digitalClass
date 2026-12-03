import { useState } from 'react'
import { ArrowRight, Check, Mail, ShieldCheck } from 'lucide-react'
import { buttonClass, fieldClass, sectionClass } from './styles'

const infoItems = [
  { icon: Mail, label: 'Email us', value: 'hello@digitalclass.app' },
]

function ContactIllustration() {
  return (
   <img src="/images/door.png" alt="Illustration of a school door with a welcome mat"
    className="w-full object-cover select-none" />
  )
}

function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section className={`${sectionClass} mb-20`} id="contact" data-home-reveal>
      <div className="grid grid-cols-[.92fr_1.08fr] overflow-hidden rounded-[32px] border border-white/90 bg-white/95 shadow-[0_28px_64px_rgba(22,25,51,.1)] max-[900px]:grid-cols-1">
        {/* Left: info + illustration */}
        <div data-home-item className="relative overflow-hidden bg-gradient-to-br from-[#161933] via-[#4D588D] to-[#6E7BF2] p-9 text-white max-[560px]:p-6">
          <span className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-[#E5D9FF]/20 blur-3xl" aria-hidden="true" />
          <span className="pointer-events-none absolute -bottom-28 -left-16 size-64 rounded-full bg-[#FDE4D8]/25 blur-3xl" aria-hidden="true" />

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
        <div data-home-item className="flex flex-col gap-5 justify-center p-9 max-[560px]:p-6">
          {sent ? (
            <div className="grid place-items-center gap-5 py-10 text-center" role="status">
              <span className="grid size-16 place-items-center rounded-full bg-[#EEF0FF] text-[#6E7BF2]"><Check size={30} /></span>
              <h3 className="m-0 text-2xl font-extrabold tracking-[-.03em] text-[#161933]">Request noted</h3>
              <p className="m-0 max-w-[340px] text-sm leading-[1.6] text-[#555C78]">
                Thanks! This demo kept your note in the browser only. Nothing was sent to a server.
              </p>
              <button className={`${buttonClass} mt-2`} type="button" onClick={() => setSent(false)}>
                Send another note
              </button>
            </div>
          ) : (
            <form className="grid gap-6" onSubmit={event => { event.preventDefault(); setSent(true) }}>
              <div>
                <h3 className="m-0 text-2xl font-extrabold tracking-[-.03em] text-[#161933]">Send us a note</h3>
                <p className="mt-1.5 mb-0 text-sm text-[#555C78]">Fill this in and we will take it from there.</p>
              </div>

              <div className="grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">
                <label className="grid gap-1.5 text-[13px] font-bold text-[#161933]">
                  Your name
                  <input className={fieldClass} required name="name" placeholder="Full name" autoComplete="name" />
                </label>
                <label className="grid gap-1.5 text-[13px] font-bold text-[#161933]">
                  School email
                  <input className={fieldClass} required type="email" name="email" placeholder="you@school.edu" autoComplete="email" />
                </label>
              </div>

              <label className="grid gap-1.5 text-[13px] font-bold text-[#161933]">
                I am a
                <select className={fieldClass} name="role" defaultValue="Teacher">
                  <option>Student</option>
                  <option>Teacher</option>
                  <option>School administrator</option>
                  <option>Parent</option>
                </select>
              </label>

              <label className="grid gap-1.5 text-[13px] font-bold text-[#161933]">
                What should we help with?
                <textarea className={`${fieldClass} min-h-32 resize-y py-3`} required name="message" placeholder="Classes, AI study tools, or a full school workspace" />
              </label>

              <button className={`${buttonClass} min-h-12`} type="submit">
                Send a note <ArrowRight size={15} />
              </button>

              <p className="m-0 flex items-center justify-center gap-1.5 text-xs text-[#6B7280]">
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
