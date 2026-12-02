import { useState } from 'react'
import { INITIAL_USER_ACCOUNTS, type PlatformUserAccount } from '../../../../data/dashboardData'
import type { RoleId } from '../../../../data/platform'
import { DataTable, PageHeader } from '../components'

export default function UserManagementSection() {
  const [accounts, setAccounts] = useState<PlatformUserAccount[]>(INITIAL_USER_ACCOUNTS)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<RoleId>('teacher')

  function createAccount(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setAccounts(prev => [
      {
        id: `USR-${Math.floor(10 + Math.random() * 89)}`,
        name: name.trim(),
        email: email.trim(),
        role,
        department: 'General',
        status: 'Active',
        lastActive: 'Just created',
      },
      ...prev,
    ])
    setName(''); setEmail('')
  }

  function toggleAccount(id: string) {
    setAccounts(prev =>
      prev.map(acc => (acc.id === id ? { ...acc, status: acc.status === 'Active' ? 'Deactivated' : 'Active' } : acc))
    )
  }

  return (
    <section className="page-stack">
      <PageHeader title="User Management" subtitle="Create platform user accounts, assign roles, and activate or deactivate access." />
      <form className="surface-card admin-form-grid" onSubmit={createAccount}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" />
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Login email" />
        <select value={role} onChange={e => setRole(e.target.value as RoleId)}>
          <option value="admin">Admin</option>
          <option value="hod">HOD</option>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
          <option value="parent">Parent</option>
        </select>
        <button type="submit" className="primary-button">Create account</button>
      </form>
      <div className="surface-card">
        <DataTable
          rows={accounts}
          getRowKey={row => row.id}
          columns={[
            { key: 'user', header: 'User', render: r => <><strong>{r.name}</strong><div><small>{r.email}</small></div></> },
            { key: 'role', header: 'Role', render: r => r.role.toUpperCase() },
            { key: 'status', header: 'Status', render: r => r.status },
            {
              key: 'actions',
              header: 'Access',
              render: r => (
                <button type="button" className="plain-button" onClick={() => toggleAccount(r.id)}>
                  {r.status === 'Active' ? 'Deactivate' : 'Activate'}
                </button>
              ),
            },
          ]}
        />
      </div>
    </section>
  )
}
