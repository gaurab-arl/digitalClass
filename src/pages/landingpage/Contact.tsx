import { useState } from 'react'
import { ArrowRight, Check, Mail } from 'lucide-react'
import { buttonClass, eyebrowClass, fieldClass, h2Class, leadClass, sectionClass } from './styles'

function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section className={`${sectionClass} mb-7 grid grid-cols-[.9fr_1.1fr] items-start gap-7 rounded-[28px] border border-white/[.9] bg-white/[.72] p-7 shadow-[0_16px_40px_rgba(80,70,160,.06)] max-[980px]:grid-cols-1`} id="contact">
      <div>
        <span className={eyebrowClass}><Mail size={16} /> Contact</span>
        <h2 className={h2Class}>Bring this classroom to your school.</h2>
        <p className={leadClass}>Tell us who you are. This preview keeps your note in the browser and does not send it to a server.</p>
      </div>

      <form className="grid gap-3" onSubmit={event => { event.preventDefault(); setSent(true) }}>
        <label className="grid gap-1.5 text-[13px] font-bold text-[#514d70]">
          Your name
          <input className={fieldClass} required name="name" placeholder="Name" />
        </label>
        <label className="grid gap-1.5 text-[13px] font-bold text-[#514d70]">
          School email
          <input className={fieldClass} required type="email" name="email" placeholder="you@school.edu" />
        </label>
        <label className="grid gap-1.5 text-[13px] font-bold text-[#514d70]">
          What should we help with?
          <textarea className={`${fieldClass} min-h-24 resize-y py-3`} required name="message" placeholder="Classes, AI study tools, or a full school workspace" />
        </label>
        <button className={buttonClass} type="submit">
          {sent ? 'Request noted' : 'Send a note'} {sent ? <Check size={15} /> : <ArrowRight size={15} />}
        </button>
        {sent && <p className="text-[13px] text-[#3d8b68]" role="status">Thanks. This demo saved nothing on a server.</p>}
      </form>
    </section>
  )
}

export default Contact
