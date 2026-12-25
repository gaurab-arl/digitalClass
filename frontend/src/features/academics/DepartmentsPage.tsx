import { ResourcePage } from '@/components/ResourcePage'
import { Status } from '@/components/ui'
import type { Department } from '@/types'

export default function DepartmentsPage() {
  return (
    <ResourcePage<Department>
      title="Departments" path="/departments/" noun="department" nameOf={row => row.name}
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'code', label: 'Short code', required: true },
        { name: 'hodName', label: 'Head of department', required: true },
        { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
      ]}
      columns={[
        { header: 'Department', cell: row => <><span className="block font-semibold text-ink">{row.name}</span><span className="text-sm text-muted">{row.code}</span></> },
        { header: 'Head', cell: row => row.hodName },
        { header: 'Teachers', align: 'right', wide: true, cell: row => row.teacherCount },
        { header: 'Students', align: 'right', wide: true, cell: row => row.studentCount },
        { header: 'Status', wide: true, cell: row => <Status value={row.status} /> },
      ]}
    />
  )
}
