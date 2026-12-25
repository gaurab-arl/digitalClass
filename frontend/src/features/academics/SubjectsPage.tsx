import { ResourcePage, type FormField } from '@/components/ResourcePage'
import { useAuth } from '@/features/auth/AuthProvider'
import { useAll } from '@/lib/query'
import type { Subject, Teacher } from '@/types'
import { departments } from './choices'

export default function SubjectsPage() {
  const { user } = useAuth()
  const teachers = useAll<Teacher>('/teachers/')
  const fields: FormField[] = [
    { name: 'title', label: 'Title', required: true, full: true },
    { name: 'code', label: 'Code', required: true },
    { name: 'credits', label: 'Credits', type: 'number', required: true, initial: 3 },
    { name: 'department', label: 'Department', type: 'select', options: departments },
    { name: 'semester', label: 'Semester', type: 'number', required: true },
    { name: 'teacherName', label: 'Teacher', type: 'select', full: true, options: teachers.items.map(item => ({ value: item.fullName, label: item.fullName })) },
  ]
  return (
    <ResourcePage<Subject>
      title="Subjects" path="/subjects/" noun="subject" nameOf={row => row.title} fields={user!.role === 'admin' ? fields : undefined}
      exportColumns={['code', 'title', 'department', 'semester', 'credits', 'teacherName']}
      filters={[{ name: 'department', label: 'Any department', options: departments }]}
      columns={[
        { header: 'Subject', cell: row => <><span className="block font-semibold text-ink">{row.title}</span><span className="text-sm text-muted">{row.code}</span></> },
        { header: 'Department', wide: true, cell: row => row.department },
        { header: 'Semester', align: 'right', cell: row => row.semester },
        { header: 'Credits', align: 'right', wide: true, cell: row => row.credits },
        { header: 'Teacher', wide: true, cell: row => row.teacherName },
      ]}
    />
  )
}
