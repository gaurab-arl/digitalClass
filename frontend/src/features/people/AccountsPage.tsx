import { ResourcePage } from '@/components/ResourcePage'
import { Button, Person, Status } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import { ago } from '@/lib/format'
import { useSend } from '@/lib/query'
import type { Account } from '@/types'

const roles = [{ value: 'student', label: 'Student' }, { value: 'teacher', label: 'Teacher' }, { value: 'hod', label: 'Head of department' }, { value: 'parent', label: 'Parent' }, { value: 'admin', label: 'Administrator' }]
const statuses = [{ value: 'pending', label: 'Waiting for approval' }, { value: 'active', label: 'Active' }, { value: 'deactivated', label: 'Deactivated' }]

export default function AccountsPage() {
  const { user } = useAuth()
  const { send, pending } = useSend()

  function action(row: Account) {
    if (row.id === user!.id) return null // You can't lock yourself out.
    const set = (status: Account['status'], message: string) => void send('PATCH', `/accounts/${row.id}/`, { status }, message)
    if (row.status === 'pending') return <Button size="sm" variant="secondary" disabled={pending} onClick={() => set('active', `${row.fullName} can sign in now`)}>Approve</Button>
    if (row.status === 'active') return <Button size="sm" variant="secondary" disabled={pending} onClick={() => set('deactivated', 'Account deactivated')}>Deactivate</Button>
    return <Button size="sm" variant="secondary" disabled={pending} onClick={() => set('active', 'Account restored')}>Restore</Button>
  }

  return (
    <ResourcePage<Account>
      title="Accounts" description="Everyone who can sign in. New sign-ups wait here until you approve them." path="/accounts/" noun="account" nameOf={row => row.fullName} canDelete={false}
      filters={[{ name: 'status', label: 'Any status', options: statuses }, { name: 'role', label: 'Any role', options: roles }]}
      fields={[
        { name: 'fullName', label: 'Full name', required: true, full: true },
        { name: 'email', label: 'Email', type: 'email', required: true, full: true, hint: 'They receive a link to set a password.' },
        { name: 'role', label: 'Role', type: 'select', options: roles, full: true },
      ]}
      columns={[
        { header: 'Name', cell: row => <Person name={row.fullName} detail={row.email} /> },
        { header: 'Role', cell: row => roles.find(item => item.value === row.role)?.label },
        { header: 'Last active', wide: true, cell: row => (row.lastActive ? ago(row.lastActive) : 'Never') },
        { header: 'Status', cell: row => <Status value={row.status} /> },
      ]}
      rowActions={action}
    />
  )
}
