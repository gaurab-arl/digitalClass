import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { Avatar, Button, Card, Confirm, PageHeader, Switch, TextField } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import { USE_MOCKS } from '@/lib/api'
import { useSend } from '@/lib/query'
import type { User } from '@/types'
import PasswordForm from './PasswordForm'

export default function ProfilePage() {
  const { user, setUser, logout } = useAuth()
  const { send, pending, error } = useSend()
  const client = useQueryClient()
  const [resetting, setResetting] = useState(false)

  async function update(values: Partial<User>, message?: string) {
    const next = await send<User>('PATCH', '/auth/me/', values, message)
    if (next) setUser(next)
  }

  return (
    <>
      <PageHeader title="Your profile" />
      <div className="grid max-w-3xl gap-5">
        <Card>
          <div className="mb-6 flex items-center gap-4">
            <Avatar name={user!.fullName} size="lg" />
            <div><h2 className="text-base">{user!.fullName}</h2><p>{user!.title}</p></div>
          </div>
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={event => { event.preventDefault(); void update(Object.fromEntries(new FormData(event.currentTarget)) as Partial<User>, 'Profile saved') }}>
            <TextField label="Full name" name="fullName" required defaultValue={user!.fullName} error={error?.fields.fullName} />
            <TextField label="Phone" name="phone" type="tel" defaultValue={user!.phone} error={error?.fields.phone} />
            <TextField label="Email" value={user!.email} disabled readOnly className="sm:col-span-2" hint="Ask the college office to change your email." />
            <Button type="submit" disabled={pending} className="justify-self-start">Save profile</Button>
          </form>
        </Card>
        <Card title="Notifications">
          <div className="divide-y divide-line">
            <Switch label="In the app" hint="Grades, new work, notices and reminders." checked={user!.notifyApp} onChange={notifyApp => void update({ notifyApp })} />
            <Switch label="By email" hint="A copy of important messages." checked={user!.notifyEmail} onChange={notifyEmail => void update({ notifyEmail })} />
          </div>
        </Card>
        <Card title="Password"><PasswordForm /></Card>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => void logout()}>Sign out</Button>
          {USE_MOCKS && <Button variant="danger" onClick={() => setResetting(true)}>Reset demo data</Button>}
        </div>
      </div>
      {resetting && (
        <Confirm title="Reset the demo?" message="Everything you changed in this browser goes back to the original sample data." action="Reset demo data" onClose={() => setResetting(false)}
          onConfirm={async () => { (await import('@/mocks/server')).resetDemo(); await client.invalidateQueries(); setResetting(false) }} />
      )}
    </>
  )
}
