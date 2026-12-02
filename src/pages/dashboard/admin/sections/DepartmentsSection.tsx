import { useState } from 'react'
import { INITIAL_DEPARTMENTS, type DepartmentRecord } from '../../../../data/dashboardData'
import { DataTable, PageHeader } from '../components'

export default function DepartmentsSection() {
  const [departments, setDepartments] = useState<DepartmentRecord[]>(INITIAL_DEPARTMENTS)
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [hodName, setHodName] = useState('')

  function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!code.trim() || !name.trim()) return
    setDepartments(prev => [
      ...prev,
      {
        id: `DEPT-${code.trim().toUpperCase()}`,
        code: code.trim().toUpperCase(),
        name: name.trim(),
        hodName: hodName.trim() || 'Unassigned',
        teacherCount: 0,
        studentCount: 0,
        courseCount: 0,
        avgAttendance: 0,
        status: 'Active',
      },
    ])
    setCode(''); setName(''); setHodName('')
  }

  return (
    <section className="page-stack">
      <PageHeader title="Departments" subtitle="Create departments, assign Heads of Department (HODs), and monitor capacity." />

      <form className="surface-card admin-form-grid" onSubmit={handleCreate}>
        <input value={code} onChange={e => setCode(e.target.value)} placeholder="Code (e.g. ECE)" />
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Department name" />
        <input value={hodName} onChange={e => setHodName(e.target.value)} placeholder="Assigned HOD name" />
        <button type="submit" className="primary-button">Create department</button>
      </form>

      <div className="surface-card">
        <DataTable
          rows={departments}
          getRowKey={row => row.id}
          columns={[
            { key: 'code', header: 'Code', render: r => r.code },
            { key: 'name', header: 'Department', render: r => <strong>{r.name}</strong> },
            { key: 'hod', header: 'Head of Department', render: r => r.hodName },
            { key: 'counts', header: 'Students / Teachers', render: r => `${r.studentCount} students · ${r.teacherCount} teachers` },
            { key: 'status', header: 'Status', render: r => r.status },
          ]}
        />
      </div>
    </section>
  )
}
