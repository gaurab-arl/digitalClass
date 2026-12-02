import { useMemo, useState } from 'react'
import { INITIAL_PARENTS, INITIAL_STUDENTS, type ParentRecord } from '../../../../data/dashboardData'
import { DataTable, PageHeader, SearchFilter } from '../components'

export default function ParentsSection() {
  const [parents, setParents] = useState<ParentRecord[]>(INITIAL_PARENTS)
  const [query, setQuery] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [studentIdsInput, setStudentIdsInput] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return parents.filter(p => !q || p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q))
  }, [parents, query])

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    const linked = studentIdsInput.split(',').map(s => s.trim()).filter(Boolean)
    setParents(prev => [
      {
        id: `PAR-${Math.floor(200 + Math.random() * 700)}`,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || '+977 9800000000',
        relation: 'Guardian',
        studentIds: linked,
        accountStatus: 'Invited',
      },
      ...prev,
    ])
    setName(''); setEmail(''); setPhone(''); setStudentIdsInput('')
  }

  function toggleStatus(id: string) {
    setParents(prev =>
      prev.map(p => (p.id === id ? { ...p, accountStatus: p.accountStatus === 'Active' ? 'Suspended' : 'Active' } : p))
    )
  }

  return (
    <section className="page-stack">
      <PageHeader title="Parents & Guardians" subtitle="Link guardians with one or more student accounts and manage portal status." />

      <form className="surface-card admin-form-grid" onSubmit={handleAdd}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Parent / guardian name" />
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
        <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone number" />
        <input value={studentIdsInput} onChange={e => setStudentIdsInput(e.target.value)} placeholder="Student IDs (e.g. STU-24068, STU-24072)" />
        <button type="submit" className="primary-button">Add parent account</button>
      </form>

      <div className="surface-card">
        <SearchFilter query={query} onQueryChange={setQuery} placeholder="Search parents by name or email…" />
        <DataTable
          rows={filtered}
          getRowKey={row => row.id}
          columns={[
            { key: 'name', header: 'Parent', render: r => <><strong>{r.name}</strong><div><small>{r.email} · {r.phone}</small></div></> },
            {
              key: 'children',
              header: 'Linked students',
              render: r =>
                r.studentIds.length === 0
                  ? 'None linked'
                  : r.studentIds.map(sid => {
                    const match = INITIAL_STUDENTS.find(s => s.id === sid)
                    return match ? `${match.name} (${sid})` : sid
                  }).join(', '),
            },
            { key: 'status', header: 'Account status', render: r => r.accountStatus },
            {
              key: 'actions',
              header: 'Actions',
              render: r => (
                <button type="button" className="plain-button" onClick={() => toggleStatus(r.id)}>
                  {r.accountStatus === 'Active' ? 'Suspend' : 'Activate'}
                </button>
              ),
            },
          ]}
        />
      </div>
    </section>
  )
}
