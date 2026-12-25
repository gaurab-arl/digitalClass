import { Badge, Bar, Button, Empty, Load, PageHeader, Table } from '@/components/ui'
import { useAll, useSend } from '@/lib/query'
import type { FacultyLoad } from '@/types'

function Hours({ row }: { row: FacultyLoad }) {
  const over = row.weeklyHours - row.targetHours
  return (
    <div className="min-w-32">
      <p className="mb-1.5 flex items-center justify-between gap-2">{row.weeklyHours} of {row.targetHours}{over > 0 && <Badge tone="bad">Over by {over}</Badge>}</p>
      <Bar value={(100 * row.weeklyHours) / row.targetHours} tone={over > 0 ? 'bad' : 'accent'} label={`${row.teacherName} hours`} />
    </div>
  )
}

export default function FacultyLoadPage() {
  const query = useAll<FacultyLoad>('/faculty-loads/')
  const { send, pending } = useSend()
  return (
    <>
      <PageHeader title="Faculty load" description="Teaching hours each week against the target. Confirm a load once it looks fair." />
      <Load query={query}>
        {() => query.items.length === 0 ? <Empty title="No teaching loads yet" /> : (
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <Table caption="Faculty load" rows={query.items} rowKey={row => row.id} columns={[
              { header: 'Teacher', cell: row => <><span className="block font-semibold text-ink">{row.teacherName}</span><span className="text-sm text-muted">{row.employeeId}</span></> },
              { header: 'Classes', wide: true, cell: row => <ul className="text-sm">{row.classes.map(item => <li key={item}>{item}</li>)}</ul> },
              { header: 'Hours', cell: row => <Hours row={row} /> },
              { header: 'Decision', align: 'right', cell: row => (row.confirmed ? <span className="text-good">Confirmed</span> : <Button size="sm" variant="secondary" disabled={pending} onClick={() => void send('PATCH', `/faculty-loads/${row.id}/`, { confirmed: true }, `Confirmed ${row.teacherName}’s load`)}>Confirm</Button>) },
            ]} />
          </div>
        )}
      </Load>
    </>
  )
}
