import { ResourcePage } from '@/components/ResourcePage'
import type { Program } from '@/types'
import { departments } from './choices'

export default function ProgramsPage() {
  return (
    <ResourcePage<Program>
      title="Programs" description="The degrees you teach and how each is divided." path="/programs/" noun="program" nameOf={row => row.name}
      fields={[
        { name: 'name', label: 'Program name', required: true },
        { name: 'department', label: 'Department', type: 'select', options: departments },
        { name: 'semesters', label: 'Semesters', type: 'number', required: true, initial: 8 },
        { name: 'intake', label: 'Seats per year', type: 'number', required: true },
        { name: 'sections', label: 'Sections', required: true, hint: 'Separate with commas, for example A, B.' },
      ]}
      columns={[
        { header: 'Program', cell: row => <span className="font-semibold text-ink">{row.name}</span> },
        { header: 'Department', wide: true, cell: row => row.department },
        { header: 'Semesters', align: 'right', cell: row => row.semesters },
        { header: 'Sections', cell: row => row.sections },
        { header: 'Seats', align: 'right', wide: true, cell: row => row.intake },
      ]}
    />
  )
}
