import { useState } from 'react'
import { Button, SelectField, TextArea, TextField } from '@/components/ui'
import { USE_MOCKS } from '@/lib/api'
import { useSend } from '@/lib/query'
import { heading, section } from './styles'

const roles = ['College administrator', 'Teacher', 'Student', 'Parent'].map(value => ({ value, label: value }))

export default function Contact() {
  const { send, pending, error } = useSend()
  const [sent, setSent] = useState(false)
  return (
    <section id="contact" className="border-t border-line">
      <div className={`${section} grid gap-10 py-24 max-md:py-16 lg:grid-cols-[1fr_1.2fr]`}>
        <div>
          <h2 className={heading}>Use it at your college</h2>
          <p className="mt-3 max-w-[42ch] text-[17px] leading-relaxed">Tell us how attendance, marks and fees are kept today. We’ll show you the same records in DigitalClass.</p>
        </div>
        {sent ? (
          <div role="status" className="grid content-start justify-items-start gap-3">
            <h3 className="text-xl">Message sent</h3>
            <p>{USE_MOCKS ? 'This is a demo, so your message stayed in the browser and no one received it.' : 'Thank you. We’ll reply by email.'}</p>
            <Button variant="secondary" onClick={() => setSent(false)}>Write another</Button>
          </div>
        ) : (
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={async event => {
            event.preventDefault()
            if ((await send('POST', '/contact/', Object.fromEntries(new FormData(event.currentTarget)))) !== undefined) setSent(true)
          }}>
            <TextField label="Your name" name="name" autoComplete="name" required error={error?.fields.name} />
            <TextField label="Email" name="email" type="email" autoComplete="email" required error={error?.fields.email} />
            <SelectField label="I am a" name="role" options={roles} className="sm:col-span-2" />
            <TextArea label="How can we help?" name="message" required className="sm:col-span-2" error={error?.fields.message} />
            <Button type="submit" disabled={pending} className="min-h-10 justify-self-start px-5">Send message</Button>
          </form>
        )}
      </div>
    </section>
  )
}
