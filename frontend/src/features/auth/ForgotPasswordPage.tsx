import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui'
import { useSend } from '@/lib/query'
import AuthField from './AuthField'
import AuthLayout from './AuthLayout'

export default function ForgotPasswordPage() {
  const { send, pending } = useSend()
  const [sent, setSent] = useState(false)
  return (
    <AuthLayout title="Reset your password" description={sent ? 'If an account uses that email, a reset link is on its way. Check your spam folder too.' : 'Enter your email and we’ll send a link to choose a new password.'}>
      {!sent && (
        <form className="grid gap-4" onSubmit={async event => {
          event.preventDefault()
          if ((await send('POST', '/auth/password/reset/', { email: new FormData(event.currentTarget).get('email') })) !== undefined) setSent(true)
        }}>
          <AuthField label="College email" name="email" type="email" autoComplete="email" required autoFocus />
          <Button type="submit" disabled={pending} className="min-h-11 text-base">Send reset link</Button>
        </form>
      )}
      <p className="mt-5"><Link to="/login" className="font-medium text-accent hover:underline">Back to sign in</Link></p>
    </AuthLayout>
  )
}
