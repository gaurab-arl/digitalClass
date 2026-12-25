import { ResourcePage, options } from '@/components/ResourcePage'
import { Person, Status } from '@/components/ui'
import { words } from '@/lib/format'
import type { Guardian } from '@/types'

const statuses = ['active', 'invited', 'suspended'].map(value => ({ value, label: words(value) }))

export default function GuardiansPage() {
  return (
    <ResourcePage<Guardian>
      title="Parents" path="/guardians/" noun="parent" nameOf={row => row.fullName}
      exportColumns={['fullName', 'relation', 'email', 'phone', 'studentNames', 'status']}
      filters={[{ name: 'status', label: 'Any status', options: statuses }]}
      fields={[
        { name: 'fullName', label: 'Full name', required: true },
        { name: 'relation', label: 'Relation', type: 'select', options: options('Mother', 'Father', 'Guardian') },
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'phone', label: 'Phone', type: 'tel', required: true },
        { name: 'studentNames', label: 'Children at the college', required: true, full: true, hint: 'Separate names with commas.' },
        { name: 'status', label: 'Account', type: 'select', options: statuses },
      ]}
      columns={[
        { header: 'Parent', cell: row => <Person name={row.fullName} detail={row.relation} /> },
        { header: 'Children', cell: row => row.studentNames },
        { header: 'Contact', wide: true, cell: row => <><span className="block">{row.email}</span><span className="text-sm text-muted">{row.phone}</span></> },
        { header: 'Account', cell: row => <Status value={row.status} /> },
      ]}
    />
  )
}
