import { useState } from 'react'
import { INITIAL_COURSES, type AcademicCourseItem } from '../../../../data/dashboardData'
import { DataTable, PageHeader } from '../components'

export default function AcademicsSection() {
  const [courses, setCourses] = useState<AcademicCourseItem[]>(INITIAL_COURSES)
  const [code, setCode] = useState('')
  const [title, setTitle] = useState('')
  const [department, setDepartment] = useState('Computer Science')
  const [semester, setSemester] = useState('Semester VI')
  const [teacher, setTeacher] = useState('')

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!code.trim() || !title.trim()) return
    setCourses(prev => [
      ...prev,
      {
        id: `CRS-${Math.floor(400 + Math.random() * 500)}`,
        code: code.trim().toUpperCase(),
        title: title.trim(),
        department,
        semester,
        credits: 3,
        assignedTeacher: teacher.trim() || 'TBA',
        sections: ['A'],
      },
    ])
    setCode(''); setTitle(''); setTeacher('')
  }

  return (
    <section className="page-stack">
      <PageHeader title="Academics · Courses, Subjects & Classes" subtitle="Configure courses, semester offerings, sections, and faculty assignments." />

      <form className="surface-card admin-form-grid" onSubmit={handleAdd}>
        <input value={code} onChange={e => setCode(e.target.value)} placeholder="Subject code (e.g. CSC 401)" />
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Subject title" />
        <input value={department} onChange={e => setDepartment(e.target.value)} placeholder="Department" />
        <input value={semester} onChange={e => setSemester(e.target.value)} placeholder="Semester" />
        <input value={teacher} onChange={e => setTeacher(e.target.value)} placeholder="Assigned teacher" />
        <button type="submit" className="primary-button">Add subject</button>
      </form>

      <div className="surface-card">
        <DataTable
          rows={courses}
          getRowKey={row => row.id}
          columns={[
            { key: 'code', header: 'Code', render: r => r.code },
            { key: 'title', header: 'Subject', render: r => <strong>{r.title}</strong> },
            { key: 'dept', header: 'Department & Semester', render: r => `${r.department} · ${r.semester}` },
            { key: 'teacher', header: 'Assigned Teacher', render: r => r.assignedTeacher },
            { key: 'sections', header: 'Sections', render: r => r.sections.join(', ') },
          ]}
        />
      </div>
    </section>
  )
}
