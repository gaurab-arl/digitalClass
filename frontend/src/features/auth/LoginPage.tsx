import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Button, ButtonLink, Problem } from '@/components/ui'
import { ApiError, USE_MOCKS } from '@/lib/api'
import AuthField from './AuthField'
import AuthLayout from './AuthLayout'
import { useAuth } from './AuthProvider'

const demoAccounts = [
  { id: 'student', label: 'Student', does: 'Classes, coursework, study assistant' },
  { id: 'teacher', label: 'Teacher', does: 'Attendance, grading, quiz maker' },
  { id: 'hod', label: 'Head of department', does: 'Approvals, syllabus, teaching load' },
  { id: 'parent', label: 'Parent', does: 'Two children’s records' },
  { id: 'admin', label: 'Administrator', does: 'Admissions, accounts, fees' },
]

export default function LoginPage() {
  const { user, login, logout } = useAuth()
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/app'
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function signIn(email: string, password: string) {
    setPending(true)
    setError('')
    try {
      await login(email, password)
      navigate(from, { replace: true })
    } catch (problem) {
      setError(problem instanceof ApiError ? problem.message : 'Sign-in didn’t work. Try again.')
      setPending(false)
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    void signIn(String(form.get('email')), String(form.get('password')))
  }

  return (
    <AuthLayout title="Sign in" description={<>New here? <Link to="/signup" className="font-medium text-accent hover:underline">Request an account</Link></>}>
      {user && !pending && (
        <div className="mb-6 rounded-lg border border-line bg-sunk p-3.5">
          <p>You’re signed in as <span className="font-medium text-ink">{user.fullName}</span>. Sign in below to use another account.</p>
          <div className="mt-2.5 flex items-center gap-4"><ButtonLink to="/app" size="sm">Open your workspace</ButtonLink><Button variant="quiet" onClick={() => void logout()}>Sign out</Button></div>
        </div>
      )}
      <form onSubmit={submit} className="grid gap-4">
        {error && <Problem message={error} />}
        <AuthField label="College email" name="email" type="email" autoComplete="email" required autoFocus placeholder="you@college.edu.np" />
        <AuthField label="Password" name="password" type="password" autoComplete="current-password" required />
        <Button type="submit" disabled={pending} className="min-h-11 text-base">{pending ? 'Signing in' : 'Sign in'}</Button>
        <Link to="/forgot-password" className="justify-self-start text-sm font-medium text-accent hover:underline">Forgot your password?</Link>
      </form>
      {USE_MOCKS && (
        <section className="mt-9">
          <h2 className="font-sans text-sm font-medium text-ink">Demo accounts, no password needed</h2>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {demoAccounts.map(({ id, label, does }) => (
              <li key={id}>
                <button type="button" disabled={pending} onClick={() => void signIn(`${id}@demo.college`, 'demo1234')} className="group flex w-full items-baseline justify-between gap-4 py-2 text-left disabled:opacity-50">
                  <span className="font-medium whitespace-nowrap text-accent group-hover:underline">{label}</span><span className="text-right text-sm text-muted">{does}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </AuthLayout>
  )
}
