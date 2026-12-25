import { Link } from 'react-router-dom'
import { Download } from 'lucide-react'
import { Badge, Button, Empty, Load, PageHeader, Table } from '@/components/ui'
import { downloadCsv } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { AttendanceConcern } from '@/types'

export default function AttendanceWatchPage() {
  const query = useAll<AttendanceConcern>('/attendance/concerns/')
  const { send, pending } = useSend()
  const exportList = () => downloadCsv('low-attendance.csv', [['Student', 'Section', 'Class', 'Attendance %', 'Teacher'], ...query.items.map(item => [item.studentName, item.section, item.subject, item.rate, item.teacherName])])
  return (
    <>
      <PageHeader title="Low attendance" description="Students below the minimum in a class. They can’t sit that final exam until it recovers.">
        <Button variant="secondary" disabled={!query.items.length} onClick={exportList}><Download size={17} /> Export CSV</Button>
      </PageHeader>
      <Load query={query}>
        {() => query.items.length === 0 ? <Empty title="Everyone is above the minimum" /> : (
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <Table caption="Students with low attendance" rows={query.items} rowKey={row => row.classId + row.studentId} columns={[
              { header: 'Student', cell: row => <Link to={`/app/students/${row.studentId}`} className="font-semibold text-ink hover:underline">{row.studentName}</Link> },
              { header: 'Class', cell: row => `${row.subject}, ${row.section}` },
              { header: 'Teacher', wide: true, cell: row => row.teacherName },
              { header: 'Attendance', align: 'right', cell: row => <Badge tone={row.rate < 65 ? 'bad' : 'warn'}>{row.rate}%</Badge> },
              { header: 'Family', align: 'right', cell: row => row.notified ? <span className="text-sm text-good">Notified</span> : <Button size="sm" variant="secondary" disabled={pending} onClick={() => void send('POST', '/attendance/concerns/notify/', { classId: row.classId, studentId: row.studentId }, `Notified ${row.studentName}’s family`)}>Notify</Button> },
            ]} />
          </div>
        )}
      </Load>
    </>
  )
}
