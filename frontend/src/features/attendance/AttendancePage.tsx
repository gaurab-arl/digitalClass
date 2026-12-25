import { useState } from 'react'
import { RecordForm } from '@/components/ResourcePage'
import { Bar, Button, Card, Load, Modal, PageHeader, Pager, Status, Table } from '@/components/ui'
import { useActiveStudent } from '@/features/auth/ActiveStudent'
import { useAuth } from '@/features/auth/AuthProvider'
import { DayMap } from '@/components/charts/DayMap'
import { day, firstName, isoDay, plural, shortDay } from '@/lib/format'
import { useAll, useGet, useSend } from '@/lib/query'
import { canMiss, isLow, mustAttend } from './allowance'
import type { AttendanceSummary, Leave } from '@/types'

export default function AttendancePage() {
  const { user } = useAuth()
  const { studentId, name } = useActiveStudent()
  const query = useGet<AttendanceSummary>(studentId && `/students/${studentId}/attendance/`)
  const leaves = useAll<Leave>('/leaves/', { studentId })
  const [asking, setAsking] = useState(false)
  const [page, setPage] = useState(1)
  const { send, pending, error } = useSend()

  return (
    <>
      <PageHeader title={user!.role === 'parent' ? `${firstName(name)}’s attendance` : 'Attendance'}><Button onClick={() => setAsking(true)}>Request leave</Button></PageHeader>
      <Load query={query}>
        {data => (
            <div className="grid gap-5">
              <Card title="By class" note={`${data.overall}% overall, ${data.required}% needed in each class`} flush>
                <Table caption="Attendance by class" rows={data.subjects} rowKey={row => row.classId} columns={[
                  { header: 'Class', cell: row => <span className="font-medium text-ink">{row.subject}</span> },
                  { header: 'Attended', wide: true, align: 'right', cell: row => `${row.attended} of ${row.held}` },
                  { header: 'Rate', cell: row => <span className="flex items-center gap-2.5 sm:w-40"><span className="flex-1 max-sm:hidden"><Bar value={row.rate} tone={isLow(row, data.required) ? 'bad' : 'accent'} label={`${row.subject} attendance`} /></span><span className="w-9 text-right tabular-nums">{row.rate}%</span></span> },
                  { header: 'What it means', cell: row => isLow(row, data.required) ? <span className="font-medium text-bad">Attend the next {plural(mustAttend(row, data.required), 'class', 'classes')} to get back to {data.required}%</span> : canMiss(row, data.required) ? `Can miss ${canMiss(row, data.required)} more` : 'Can’t miss the next one' },
                ]} />
              </Card>
              <div className="grid items-start gap-5 lg:grid-cols-[1.5fr_1fr]">
                <Card title="Day by day" flush>
                  <Table caption="Attendance log" rows={data.log.slice((page - 1) * 10, page * 10)} rowKey={row => row.id} columns={[
                    { header: 'Date', cell: row => <span className="whitespace-nowrap">{shortDay(row.date)}</span> },
                    { header: 'Class', cell: row => <span className="font-medium text-ink">{row.subject}</span> },
                    { header: 'Mark', cell: row => <Status value={row.mark} /> },
                  ]} />
                  <Pager page={page} pageSize={10} count={data.log.length} onChange={setPage} />
                </Card>
                <div className="grid gap-5">
                <Card title="Last six weeks"><DayMap log={data.log} /></Card>
                <Card title="Leave requests">
                  {leaves.items.length === 0 ? <p>No requests yet.</p> : (
                    <ul className="grid gap-4">
                      {leaves.items.map(item => (
                        <li key={item.id} className="flex items-start justify-between gap-3">
                          <span><span className="block font-semibold text-ink">{item.reason}</span><span className="text-sm text-muted">{item.startsOn === item.endsOn ? day(item.startsOn) : `${day(item.startsOn)} to ${day(item.endsOn)}`}</span></span>
                          <Status value={item.status} />
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
                </div>
              </div>
            </div>
        )}
      </Load>
      {asking && (
        <Modal title="Request leave" onClose={() => setAsking(false)}>
          <RecordForm submitLabel="Send request" pending={pending} errors={error?.fields} onCancel={() => setAsking(false)}
            fields={[
              { name: 'startsOn', label: 'First day', type: 'date', required: true, initial: isoDay() },
              { name: 'endsOn', label: 'Last day', type: 'date', required: true, initial: isoDay() },
              { name: 'reason', label: 'Reason', type: 'textarea', required: true },
            ]}
            onSubmit={async values => { if (await send('POST', '/leaves/', { ...values, studentId }, 'Request sent')) setAsking(false) }} />
        </Modal>
      )}
    </>
  )
}
