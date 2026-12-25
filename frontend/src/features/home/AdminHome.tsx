import { Link } from 'react-router-dom'
import { ButtonLink, Card, Empty, Load, Table } from '@/components/ui'
import { DAYS, agoInline, clock, day, money, plural } from '@/lib/format'
import { useAll, useGet } from '@/lib/query'
import type { AtRisk, AuditLog, Clash, CollegeSummary, Fee } from '@/types'
import AdminQueue from './AdminQueue'
import HomeHeader, { HomeColumns } from './HomeHeader'

export default function AdminHome() {
  const summary = useGet<CollegeSummary>('/reports/summary/')
  const fees = useAll<Fee>('/fees/')
  const clashes = useAll<Clash>('/timetable/clashes/')
  const risks = useAll<AtRisk>('/insights/at-risk/')
  const log = useAll<AuditLog>('/audit-logs/', { pageSize: 6 })
  const overdue = fees.items.filter(item => item.status === 'overdue').sort((a, b) => b.amount - b.paid - (a.amount - a.paid))
  const owed = overdue.reduce((sum, item) => sum + item.amount - item.paid, 0)

  return (
    <>
      <HomeHeader summary={summary.data ? `${summary.data.students.toLocaleString()} students, ${summary.data.teachers} teachers, ${summary.data.classes} classes.` : 'Loading the college.'}><ButtonLink to="/app/notices" variant="secondary">Write a notice</ButtonLink><ButtonLink to="/app/students" variant="secondary">Find a student</ButtonLink></HomeHeader>
      <HomeColumns
        main={
          <>
            <AdminQueue />
            <Card title="Overdue fees" note={fees.data ? `${money(owed)} from ${plural(overdue.length, 'student')}` : undefined} flush action={<ButtonLink to="/app/fee-accounts" variant="quiet">Fee accounts</ButtonLink>}>
              <Load query={fees}>
                {() => overdue.length === 0 ? <Empty title="Nothing is overdue" /> : (
                  <Table caption="Overdue fees" rows={overdue.slice(0, 6)} rowKey={row => row.id} columns={[
                    { header: 'Student', cell: row => <><Link to={`/app/students/${row.studentId}`} className="font-medium text-ink hover:underline">{row.studentName}</Link><span className="block text-sm text-muted">{row.title}</span></> },
                    { header: 'Was due', wide: true, cell: row => day(row.dueOn) },
                    { header: 'Paid', align: 'right', wide: true, cell: row => money(row.paid) },
                    { header: 'Owed', align: 'right', cell: row => <span className="font-medium text-ink">{money(row.amount - row.paid)}</span> },
                  ]} />
                )}
              </Load>
            </Card>
            <Card title="Departments" flush action={<ButtonLink to="/app/departments" variant="quiet">Manage</ButtonLink>}>
              <Load query={summary}>{data => <Table caption="Departments" rows={data.departments} rowKey={row => row.name} columns={[{ header: 'Department', cell: row => <span className="font-medium text-ink">{row.name}</span> }, { header: 'Students', align: 'right', cell: row => row.students }, { header: 'Attendance', align: 'right', cell: row => `${row.attendance}%` }]} />}</Load>
            </Card>
          </>
        }
        side={
          <>
            <Card title="College today" flush>
              <Load query={summary}>
                {data => (
                  <dl className="divide-y divide-line">
                    {[
                      ['Attendance, latest day', `${data.attendanceToday}%`, '/app/reports'], ['Fees collected', `${Math.round((100 * data.feesCollected) / data.feesBilled)}%`, '/app/fee-accounts'],
                      ['Students at risk', String(risks.items.length), '/app/insights'], ['Applications to review', String(data.pendingAdmissions), '/app/admissions'],
                    ].map(([label, value, to]) => <div key={label} className="flex justify-between gap-3 px-4 py-2"><dt><Link to={to} className="hover:underline">{label}</Link></dt><dd className="font-medium text-ink tabular-nums">{value}</dd></div>)}
                  </dl>
                )}
              </Load>
            </Card>
            <Card title="Timetable clashes" note={clashes.data ? String(clashes.items.length) : undefined} flush action={<ButtonLink to="/app/timetable" variant="quiet">Timetable</ButtonLink>}>
              <Load query={clashes}>{() => clashes.items.length === 0 ? <p className="p-4 text-muted">No clashes.</p> : <ul className="divide-y divide-line">{clashes.items.slice(0, 4).map(item => <li key={item.id} className="px-4 py-2"><span className="block font-medium text-ink">{item.detail}</span><span className="text-sm text-muted">{DAYS[item.day]}, {clock(item.start)}</span></li>)}</ul>}</Load>
            </Card>
            <Card title="Recent changes" flush action={<ButtonLink to="/app/activity" variant="quiet">Full log</ButtonLink>}>
              <Load query={log}>{() => <ul className="divide-y divide-line">{log.items.slice(0, 5).map(item => <li key={item.id} className="px-4 py-2"><span className="block text-ink">{item.actor} {item.action.charAt(0).toLowerCase() + item.action.slice(1)}</span><span className="text-sm text-muted">{item.target}, {agoInline(item.createdAt)}</span></li>)}</ul>}</Load>
            </Card>
          </>
        }
      />
    </>
  )
}
