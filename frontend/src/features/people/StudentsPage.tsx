import { useNavigate } from 'react-router-dom'
import { ResourcePage, options, type FormField } from '@/components/ResourcePage'
import { Badge, Person, Status } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import type { Student } from '@/types'
import { departments, programs } from '@/features/academics/choices'

const statuses = [{ value: 'active', label: 'Active' }, { value: 'probation', label: 'Probation' }, { value: 'on_leave', label: 'On leave' }, { value: 'graduated', label: 'Graduated' }]

const fields: FormField[] = [
  { name: 'fullName', label: 'Full name', required: true },
  { name: 'rollNo', label: 'Roll number', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'tel' },
  { name: 'department', label: 'Department', type: 'select', options: departments },
  { name: 'program', label: 'Program', type: 'select', options: programs },
  { name: 'semester', label: 'Semester', type: 'number', required: true, initial: 1 },
  { name: 'section', label: 'Section', required: true },
  { name: 'guardianName', label: 'Parent or guardian' },
  { name: 'status', label: 'Status', type: 'select', options: statuses },
]

export default function StudentsPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  return (
    <ResourcePage<Student>
      title="Students" path="/students/" noun="student" nameOf={row => row.fullName} onOpen={row => navigate(`/app/students/${row.id}`)}
      fields={user!.role === 'admin' ? fields : undefined}
      exportColumns={['rollNo', 'fullName', 'email', 'phone', 'program', 'semester', 'section', 'attendanceRate', 'gpa', 'status']}
      filters={[{ name: 'department', label: 'Any department', options: departments }, { name: 'section', label: 'Any section', options: options('VI A', 'VI B', 'II B', 'CE II A') }, { name: 'status', label: 'Any status', options: statuses }]}
      columns={[
        { header: 'Student', cell: row => <Person name={row.fullName} detail={row.rollNo} /> },
        { header: 'Program', wide: true, cell: row => `${row.program}, ${row.section}` },
        { header: 'GPA', align: 'right', wide: true, cell: row => row.gpa.toFixed(2) },
        { header: 'Attendance', align: 'right', cell: row => <Badge tone={row.attendanceRate < 75 ? 'bad' : 'neutral'}>{row.attendanceRate}%</Badge> },
        { header: 'Status', wide: true, cell: row => <Status value={row.status} /> },
      ]}
    />
  )
}
