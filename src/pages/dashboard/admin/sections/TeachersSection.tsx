import { useMemo, useState } from 'react'
import { INITIAL_TEACHERS, type TeacherRecord } from '../../../../data/dashboardData'
import { DataTable, PageHeader, SearchFilter } from '../components'

const EMPTY_TEACHER = {
  name: '',
  email: '',
  department: 'Computer Science',
  designation: 'Lecturer',
  employmentType: 'Full-time' as TeacherRecord['employmentType'],
  status: 'Active' as TeacherRecord['status'],
  subjectsText: '',
}

export default function TeachersSection() {
  const [teachers, setTeachers] = useState<TeacherRecord[]>(INITIAL_TEACHERS)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [form, setForm] = useState(EMPTY_TEACHER)
  const [editingId, setEditingId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return teachers.filter(t => {
      const matchesStatus = statusFilter === 'ALL' || t.status === statusFilter
      const q = query.trim().toLowerCase()
      const matchesQuery = !q || t.name.toLowerCase().includes(q) || t.department.toLowerCase().includes(q)
      return matchesStatus && matchesQuery
    })
  }, [teachers, query, statusFilter])

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    const subjects = form.subjectsText.split(',').map(s => s.trim()).filter(Boolean)
    if (editingId) {
      setTeachers(prev =>
        prev.map(t =>
          t.id === editingId
            ? { ...t, name: form.name.trim(), email: form.email.trim(), department: form.department, designation: form.designation, employmentType: form.employmentType, status: form.status, subjects }
            : t
        )
      )
      setEditingId(null)
    } else {
      setTeachers(prev => [
        {
          id: `FAC-${Math.floor(100 + Math.random() * 899)}`,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: '+977 9851000000',
          department: form.department,
          designation: form.designation,
          employmentType: form.employmentType,
          status: form.status,
          subjects: subjects.length ? subjects : ['General Elective'],
          weeklyHours: 14,
        },
        ...prev,
      ])
    }
    setForm(EMPTY_TEACHER)
  }

  return (
    <section className="page-stack">
      <PageHeader title="Teachers" subtitle="Manage faculty directory, subject assignments, and availability status." />

      <form className="surface-card admin-form-grid" onSubmit={handleSave}>
        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Faculty name" />
        <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email" />
        <input value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} placeholder="Department" />
        <input value={form.designation} onChange={e => setForm({ ...form, designation: e.target.value })} placeholder="Designation" />
        <input value={form.subjectsText} onChange={e => setForm({ ...form, subjectsText: e.target.value })} placeholder="Subjects (comma-separated)" />
        <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as TeacherRecord['status'] })}>
          <option value="Active">Active</option>
          <option value="On Leave">On Leave</option>
          <option value="Inactive">Inactive</option>
        </select>
        <div className="admin-form-actions">
          <button type="submit" className="primary-button">{editingId ? 'Update teacher' : 'Add teacher'}</button>
          {editingId && <button type="button" className="plain-button" onClick={() => { setEditingId(null); setForm(EMPTY_TEACHER) }}>Cancel</button>}
        </div>
      </form>

      <div className="surface-card">
        <SearchFilter
          query={query}
          onQueryChange={setQuery}
          placeholder="Search faculty by name or department…"
          filterValue={statusFilter}
          onFilterChange={setStatusFilter}
          filterOptions={[
            { label: 'All statuses', value: 'ALL' },
            { label: 'Active', value: 'Active' },
            { label: 'On Leave', value: 'On Leave' },
            { label: 'Inactive', value: 'Inactive' },
          ]}
        />
        <DataTable
          rows={filtered}
          getRowKey={row => row.id}
          columns={[
            { key: 'id', header: 'ID', render: r => r.id },
            { key: 'name', header: 'Teacher', render: r => <><strong>{r.name}</strong><div><small>{r.designation} · {r.email}</small></div></> },
            { key: 'dept', header: 'Department', render: r => r.department },
            { key: 'subjects', header: 'Assigned subjects', render: r => r.subjects.join(', ') },
            { key: 'status', header: 'Status', render: r => r.status },
            {
              key: 'actions',
              header: 'Actions',
              render: r => (
                <button
                  type="button"
                  className="plain-button"
                  onClick={() => {
                    setEditingId(r.id)
                    setForm({
                      name: r.name,
                      email: r.email,
                      department: r.department,
                      designation: r.designation,
                      employmentType: r.employmentType,
                      status: r.status,
                      subjectsText: r.subjects.join(', '),
                    })
                  }}
                >
                  Edit
                </button>
              ),
            },
          ]}
        />
      </div>
    </section>
  )
}
