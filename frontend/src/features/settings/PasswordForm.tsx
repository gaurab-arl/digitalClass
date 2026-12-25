import { useState } from 'react'
import { Button, TextField } from '@/components/ui'
import { useSend } from '@/lib/query'

export default function PasswordForm() {
  const { send, pending, error } = useSend()
  const [mismatch, setMismatch] = useState('')
  return (
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={async event => {
      event.preventDefault()
      const form = event.currentTarget
      const values = Object.fromEntries(new FormData(form)) as Record<string, string>
      if (values.next !== values.confirm) return setMismatch('The passwords don’t match.')
      setMismatch('')
      if ((await send('POST', '/auth/password/change/', { current: values.current, new: values.next }, 'Password changed')) !== undefined) form.reset()
    }}>
      <TextField label="Current password" name="current" type="password" autoComplete="current-password" required className="sm:col-span-2" error={error?.fields.current} />
      <TextField label="New password" name="next" type="password" autoComplete="new-password" minLength={8} required error={error?.fields.new} />
      <TextField label="Repeat new password" name="confirm" type="password" autoComplete="new-password" required error={mismatch} />
      <Button type="submit" disabled={pending} className="justify-self-start">Change password</Button>
    </form>
  )
}
