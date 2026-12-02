import { useMemo, useState } from 'react'
import { INITIAL_STUDENTS, type StudentRecord } from '../../../../data/dashboardData'
import { ConfirmationModal, DataTable, PageHeader, Pagination, SearchFilter } from '../components'

const PAGE_SIZE = 5

const EMPTY_FORM = {
  name: '',
  email: '',
  department: 'Computer Science',
  semester: 'Semester VI',
  section: 'VI A',
  enrollmentStatus: 'Active' as StudentRecord['enrollmentStatus'],
}

export default function StudentsSection() {
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS)
  const [query, setQuery] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('ALL')
  const [page, setPage] = useState(1)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [error, setError] = useState('')

  const filtered = useMemo(() => {
    return students.filter(s => {
      const matchesDept = departmentFilter === 'ALL' || s.department === departmentFilter
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q || s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
      return matchesDept && matchesQuery
    })
  }, [students, query, departmentFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) {
      setError('Student name and email are required.')
      return
    }
    setError('')
    if (editingId) {
      setStudents(prev => prev.map(s => (s.id === editingId ? { ...s, ...form, name: form.name.trim(), email: form.email.trim() } : s)))
      setEditingId(null)
    } else {
      const nextId = `STU-${Math.floor(25000 + Math.random() * 900)}`
      setStudents(prev => [
        {
          id: nextId,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: '+977 9800000000',
          department: form.department,
          course: form.department === 'Civil Engineering' ? 'BE Civil' : 'BSc. CSIT',
          semester: form.semester,
          section: form.section,
          admissionStatus: 'Admitted',
          enrollmentStatus: form.enrollmentStatus,
          attendanceRate: 100,
          gpa: 0,
          feeBalance: 0,
          parentIds: [],
        },
        ...prev,
      ])
    }
    setForm(EMPTY_FORM)
    setPage(1)
  }

  return (
    <section className="page-stack">
      <PageHeader title="Students" subtitle="Manage student records, academic placement, and enrollment status." />

      <form className="surface-card admin-form-grid" onSubmit={handleSave}>
        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
        <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email address" />
        <select value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>
          <option value="Computer Science">Computer Science</option>
          <option value="Civil Engineering">Civil Engineering</option>
          <option value="Business Administration">Business Administration</option>
        </select>
        <input value={form.semester} onChange={e => setForm({ ...form, semester: e.target.value })} placeholder="Semester" />
        <input value={form.section} onChange={e => setForm({ ...form, section: e.target.value })} placeholder="Section" />
        <select
          value={form.enrollmentStatus}
          onChange={e => setForm({ ...form, enrollmentStatus: e.target.value as StudentRecord['enrollmentStatus'] })}
        >
          <option value="Active">Active</option>
          <option value="Probation">Probation</option>
          <option value="On Leave">On Leave</option>
        </select>
        <div className="admin-form-actions">
          <button type="submit" className="primary-button">{editingId ? 'Update student' : 'Add student'}</button>
          {editingId && (
            <button type="button" className="plain-button" onClick={() => { setEditingId(null); setForm(EMPTY_FORM) }}>
              Cancel
            </button>
          )}
        </div>
        {error && <p className="form-error">{error}</p>}
      </form>

      <div className="surface-card">
        <SearchFilter
          query={query}
          onQueryChange={v => { setQuery(v); setPage(1) }}
          placeholder="Search by student name, ID, or email…"
          filterValue={departmentFilter}
          onFilterChange={v => { setDepartmentFilter(v); setPage(1) }}
          filterOptions={[
            { label: 'All departments', value: 'ALL' },
            { label: 'Computer Science', value: 'Computer Science' },
            { label: 'Civil Engineering', value: 'Civil Engineering' },
            { label: 'Business Administration', value: 'Business Administration' },
          ]}
        />
        <DataTable
          rows={paginated}
          getRowKey={row => row.id}
          columns={[
            { key: 'id', header: 'Student ID', render: r => r.id },
            { key: 'name', header: 'Student', render: r => <><strong>{r.name}</strong><div><small>{r.email}</small></div></> },
            { key: 'class', header: 'Department & Class', render: r => `${r.department} · ${r.semester} (${r.section})` },
            { key: 'attendance', header: 'Attendance', render: r => `${r.attendanceRate}%` },
            { key: 'status', header: 'Status', render: r => r.enrollmentStatus },
            {
              key: 'actions',
              header: 'Actions',
              render: r => (
                <div className="admin-row-actions">
                  <button
                    type="button"
                    className="plain-button"
                    onClick={() => {
                      setEditingId(r.id)
                      setForm({
                        name: r.name,
                        email: r.email,
                        department: r.department,
                        semester: r.semester,
                        section: r.section,
                        enrollmentStatus: r.enrollmentStatus,
                      })
                    }}
                  >
                    Edit
                  </button>
                  <button type="button" className="plain-button" onClick={() => setDeleteId(r.id)}>Delete</button>
                </div>
              ),
            },
          ]}
        />
        <Pagination page={page} totalPages={totalPages} totalItems={filtered.length} onPageChange={setPage} />
      </div>

      <ConfirmationModal
        open={Boolean(deleteId)}
        title="Delete student record"
        message="Remove this student from the local directory? This affects frontend demo state only."
        confirmLabel="Delete"
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) setStudents(prev => prev.filter(s => s.id !== deleteId))
          setDeleteId(null)
        }}
      />
    </section>
  )
}
