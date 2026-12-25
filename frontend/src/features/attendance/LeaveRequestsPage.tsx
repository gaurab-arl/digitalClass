import { useState } from 'react'
import { Button, Empty, Load, PageHeader, Status, Table, Tabs } from '@/components/ui'
import { day } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { Leave } from '@/types'

const views = [['pending', 'Waiting'], ['approved', 'Approved'], ['declined', 'Declined']] as const

export default function LeaveRequestsPage() {
  const query = useAll<Leave>('/leaves/')
  const [view, setView] = useState<Leave['status']>('pending')
  const { send, pending } = useSend()
  const rows = query.items.filter(item => item.status === view)
  const decide = (item: Leave, status: Leave['status']) => void send('PATCH', `/leaves/${item.id}/`, { status }, status === 'approved' ? 'Leave approved' : 'Leave declined')
  return (
    <>
      <PageHeader title="Leave requests" description="The student and their parents are told when you decide." />
      <Tabs label="Filter requests" value={view} onChange={setView} items={views.map(([value, label]) => ({ value, label, count: query.items.filter(item => item.status === value).length }))} />
      <Load query={query}>
        {() => rows.length === 0 ? <Empty title={view === 'pending' ? 'No requests waiting' : `Nothing ${view}`} /> : (
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <Table caption="Leave requests" rows={rows} rowKey={row => row.id} columns={[
              { header: 'Student', cell: row => <span className="font-semibold text-ink">{row.studentName}</span> },
              { header: 'Dates', cell: row => (row.startsOn === row.endsOn ? day(row.startsOn) : `${day(row.startsOn)} to ${day(row.endsOn)}`) },
              { header: 'Reason', cell: row => row.reason },
              { header: 'Decision', align: 'right', cell: row => row.status !== 'pending' ? <Status value={row.status} /> : (
                <span className="flex justify-end gap-2">
                  <Button size="sm" variant="secondary" disabled={pending} onClick={() => decide(row, 'approved')}>Approve</Button>
                  <Button size="sm" variant="secondary" disabled={pending} onClick={() => decide(row, 'declined')}>Decline</Button>
                </span>
              ) },
            ]} />
          </div>
        )}
      </Load>
    </>
  )
}
