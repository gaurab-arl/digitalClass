import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, ButtonLink, Problem } from '@/components/ui'
import { cn } from '@/lib/format'
import { useSend } from '@/lib/query'
import AuthField from './AuthField'
import AuthLayout from './AuthLayout'

/** Department heads and administrators are added by the college, never by sign-up. */
const roles = [
  { id: 'student', title: 'Student', text: 'Classes, coursework and study help', idLabel: 'Roll number', idHint: 'Printed on your ID card, such as CS-2080-001.' },
  { id: 'teacher', title: 'Teacher', text: 'Teaching, grading and class records', idLabel: 'Employee ID', idHint: 'From your appointment letter, such as FAC-014.' },
  { id: 'parent', title: 'Parent', text: 'Follow your child’s progress', idLabel: 'Your child’s roll number', idHint: 'The office uses this to link your accounts.' },
]
const steps = ['Role', 'Details', 'Password']

function strength(password: string) {
  const score = [password.length >= 8, password.length >= 12, /[a-z]/.test(password) && /[A-Z]/.test(password), /\d|[^\w\s]/.test(password)].filter(Boolean).length
  return { score, label: password.length < 8 ? 'At least 8 characters' : ['', 'Weak', 'Fair', 'Good', 'Strong'][score] }
}

export default function RegisterPage() {
  const { send, pending, error } = useSend()
  const [step, setStep] = useState(0)
  const [role, setRole] = useState(roles[0])
  const [values, setValues] = useState({ fullName: '', email: '', collegeId: '', password: '', confirm: '' })
  const [mismatch, setMismatch] = useState('')
  const [sent, setSent] = useState(false)
  const bind = (name: keyof typeof values) => ({ name, value: values[name], onChange: (event: { target: { value: string } }) => setValues({ ...values, [name]: event.target.value }), error: error?.fields[name] })
  const power = strength(values.password)

  if (sent) {
    return (
      <AuthLayout scene="stairs" title="Request sent" description={`The college office checks each request. We’ll write to ${values.email} when your account is ready.`}>
        <ButtonLink to="/login" className="min-h-11 w-full text-base">Back to sign in</ButtonLink>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout scene="stairs" title="Request an account" description={['Choose your role. The college office checks it.', 'Use the name on your college record.', 'You’ll use it with your email to sign in.'][step]}>
      <ol className="mb-6 flex gap-5 border-b border-line text-sm" aria-label="Progress">
        {steps.map((name, index) => <li key={name} aria-current={index === step ? 'step' : undefined} className={cn('-mb-px border-b-2 pb-2 font-medium', index === step ? 'border-accent text-ink' : 'border-transparent text-muted')}>{index + 1}. {name}</li>)}
      </ol>
      <form className="grid gap-4" onSubmit={async event => {
        event.preventDefault()
        if (step < 2) return setStep(step + 1)
        if (values.password !== values.confirm) return setMismatch('The passwords don’t match.')
        setMismatch('')
        const { confirm: _confirm, ...body } = values
        if ((await send('POST', '/auth/register/', { ...body, role: role.id })) !== undefined) setSent(true)
        else setStep(1) // Server errors are about the details, so show them there.
      }}>
        {error && <Problem message={error.message} />}
        {step === 0 && (
          <fieldset className="divide-y divide-line rounded-lg border border-line">
            <legend className="sr-only">Your role</legend>
            {roles.map(item => (
              <label key={item.id} className="flex cursor-pointer items-start gap-3 p-3.5 hover:bg-sunk">
                <input type="radio" name="role" className="mt-1 size-4 accent-(--accent-solid)" checked={item === role} onChange={() => setRole(item)} />
                <span><span className="block font-medium text-ink">{item.title}</span><span className="text-sm text-muted">{item.text}</span></span>
              </label>
            ))}
          </fieldset>
        )}
        {step === 1 && (
          <>
            <AuthField label="Full name" autoComplete="name" required autoFocus {...bind('fullName')} />
            <AuthField label="Email" type="email" autoComplete="email" required {...bind('email')} />
            <AuthField label={role.idLabel} required hint={role.idHint} {...bind('collegeId')} />
          </>
        )}
        {step === 2 && (
          <>
            <AuthField label="Password" type="password" autoComplete="new-password" minLength={8} required autoFocus {...bind('password')} />
            <div aria-live="polite" className="-mt-1 flex items-center gap-3"><span className="flex flex-1 gap-1.5">{[1, 2, 3, 4].map(level => <span key={level} className={cn('h-1 flex-1 rounded-full', power.score >= level && values.password.length >= 8 ? (power.score < 3 ? 'bg-warn' : 'bg-good') : 'bg-line')} />)}</span><span className="text-sm">{power.label}</span></div>
            <AuthField label="Repeat password" type="password" autoComplete="new-password" required {...bind('confirm')} error={mismatch} />
          </>
        )}
        <div className="mt-2 flex gap-3">
          {step > 0 && <Button variant="secondary" className="min-h-11 px-6 text-base" onClick={() => setStep(step - 1)}>Back</Button>}
          <Button type="submit" disabled={pending} className="min-h-11 flex-1 text-base">{step < 2 ? 'Continue' : pending ? 'Sending' : 'Send request'}</Button>
        </div>
      </form>
      <p className="mt-5">Already have an account? <Link to="/login" className="font-medium text-accent hover:underline">Sign in</Link></p>
    </AuthLayout>
  )
}
