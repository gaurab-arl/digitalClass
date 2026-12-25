import { ResourcePage, type FormField } from '@/components/ResourcePage'
import { Person, Status } from '@/components/ui'
import { departments } from '@/features/academics/choices'
import { useAuth } from '@/features/auth/AuthProvider'
import { words } from '@/lib/format'
import type { Teacher } from '@/types'

const statuses = [{ value: 'active', label: 'Active' }, { value: 'on_leave', label: 'On leave' }, { value: 'inactive', label: 'Inactive' }]

const fields: FormField[] = [
  { name: 'fullName', label: 'Full name', required: true },
  { name: 'employeeId', label: 'Employee ID', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'tel' },
  { name: 'department', label: 'Department', type: 'select', options: departments },
  { name: 'designation', label: 'Position', required: true },
  { name: 'employment', label: 'Employment', type: 'select', options: ['full_time', 'part_time', 'visiting'].map(value => ({ value, label: words(value) })) },
  { name: 'status', label: 'Status', type: 'select', options: statuses },
  { name: 'office', label: 'Office' },
  { name: 'officeHours', label: 'Office hours' },
]

export default function TeachersPage() {
  const { user } = useAuth()
  return (
    <ResourcePage<Teacher>
      title="Teachers" path="/teachers/" noun="teacher" nameOf={row => row.fullName}
      fields={user!.role === 'admin' ? fields : undefined}
      exportColumns={['employeeId', 'fullName', 'email', 'phone', 'department', 'designation', 'status']}
      filters={[{ name: 'department', label: 'Any department', options: departments }, { name: 'status', label: 'Any status', options: statuses }]}
      columns={[
        { header: 'Teacher', cell: row => <Person name={row.fullName} detail={row.employeeId} /> },
        { header: 'Position', wide: true, cell: row => <><span className="block text-ink">{row.designation}</span><span className="text-sm text-muted">{row.department}</span></> },
        { header: 'Email', wide: true, cell: row => <a href={`mailto:${row.email}`} className="text-accent hover:underline">{row.email}</a> },
        { header: 'Status', cell: row => <Status value={row.status} /> },
      ]}
    />
  )
}
