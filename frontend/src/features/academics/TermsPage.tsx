import { ResourcePage } from '@/components/ResourcePage'
import { Status } from '@/components/ui'
import { day } from '@/lib/format'
import type { Term } from '@/types'

export default function TermsPage() {
  return (
    <ResourcePage<Term>
      title="Terms" path="/terms/" noun="term" nameOf={row => row.name} searchable={false}
      fields={[
        { name: 'name', label: 'Name', required: true, full: true },
        { name: 'startsOn', label: 'Starts', type: 'date', required: true },
        { name: 'endsOn', label: 'Ends', type: 'date', required: true },
        { name: 'status', label: 'Status', type: 'select', options: [{ value: 'upcoming', label: 'Upcoming' }, { value: 'current', label: 'Current' }, { value: 'closed', label: 'Closed' }] },
      ]}
      columns={[
        { header: 'Term', cell: row => <span className="font-semibold text-ink">{row.name}</span> },
        { header: 'Starts', cell: row => day(row.startsOn) },
        { header: 'Ends', cell: row => day(row.endsOn) },
        { header: 'Status', cell: row => <Status value={row.status} /> },
      ]}
    />
  )
}
