import { Mail } from 'lucide-react'
import { ButtonLink, Card, Empty, Load } from '@/components/ui'
import { useActiveStudent } from '@/features/auth/ActiveStudent'
import { useAuth } from '@/features/auth/AuthProvider'
import NoticeList from '@/features/notices/NoticeList'
import { cn, day, firstName, money } from '@/lib/format'
import { useAll, useGet } from '@/lib/query'
import type { AttendanceSummary, Fee, Progress, Teacher, TodoItem, User, WeeklySummary } from '@/types'
import AttendancePanel from './AttendancePanel'
import CourseworkPanel from './CourseworkPanel'
import ExamsPanel from './ExamsPanel'
import HomeHeader, { HomeColumns } from './HomeHeader'
import Schedule from './Schedule'

/** One child's figures. Choosing a row changes the rest of the page. */
function ChildRow({ child, active, onChoose }: { child: User['children'][number]; active: boolean; onChoose: () => void }) {
  const attendance = useGet<AttendanceSummary>(`/students/${child.id}/attendance/`).data
  const progress = useGet<Progress>(`/students/${child.id}/progress/`).data
  const missing = useAll<TodoItem>(`/students/${child.id}/todo/`).items.filter(item => item.submission.status === 'missing').length
  const fee = useAll<Fee>(`/students/${child.id}/fees/`).items[0]
  const low = attendance && attendance.overall < attendance.required, owed = fee ? fee.amount - fee.paid : 0
  const cell = 'px-4 py-2.5 text-right tabular-nums'
  return (
    <tr className={cn('border-b border-line last:border-0', active && 'bg-accent-soft')}>
      <th scope="row" className="px-4 py-2.5 text-left font-normal"><button type="button" aria-pressed={active} onClick={onChoose} className="text-left font-medium text-ink hover:underline">{child.fullName}</button><span className="block text-sm text-muted">{child.program}, {child.section}</span></th>
      <td className={cn(cell, low && 'font-medium text-bad')}>{attendance && `${attendance.overall}%`}</td>
      <td className={cell}>{progress && `${progress.coursework}%`}</td>
      <td className={cn(cell, missing > 0 && 'font-medium text-bad')}>{missing}</td>
      <td className={cn(cell, 'max-md:hidden')}>{fee && (owed ? `${money(owed)} by ${day(fee.dueOn)}` : 'Paid')}</td>
    </tr>
  )
}

export default function ParentHome() {
  const { user } = useAuth()
  const { studentId, name, choose } = useActiveStudent()
  const summary = useGet<WeeklySummary>(studentId && `/students/${studentId}/weekly-summary/`)
  const teachers = useAll<Teacher & { subject: string }>(studentId && `/students/${studentId}/teachers/`)
  if (!studentId) return <Empty title="No child linked yet">Ask the college office to link your account to your child’s record.</Empty>
  const first = firstName(name)

  return (
    <>
      <HomeHeader summary={`Showing ${first}. Choose another child from the table.`}><ButtonLink to="/app/attendance" variant="secondary">Request leave</ButtonLink><ButtonLink to="/app/fees" variant="secondary">Fees and receipts</ButtonLink></HomeHeader>
      <HomeColumns
        main={
          <>
            <Card title="Your children" flush>
              <div className="thin-scroll overflow-x-auto">
                <table className="w-full">
                  <caption className="sr-only">Your children at a glance</caption>
                  <thead><tr className="border-b border-line bg-sunk/60 text-[13px] text-muted">{['Name', 'Attendance', 'Average', 'Late work', 'Fees due'].map((title, index) => <th key={title} scope="col" className={cn('px-4 py-2 font-medium whitespace-nowrap', index ? 'text-right' : 'text-left', index === 4 && 'max-md:hidden')}>{title}</th>)}</tr></thead>
                  <tbody>{user!.children.map(child => <ChildRow key={child.id} child={child} active={child.id === studentId} onChoose={() => choose(child.id)} />)}</tbody>
                </table>
              </div>
            </Card>
            <Card title={`${first} this week`}>
              <Load query={summary} rows={2}>
                {data => (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div><h3 className="text-sm text-bad">Needs attention</h3><ul className="mt-1.5 grid gap-1.5">{data.watch.map(item => <li key={item}>{item}</li>)}{data.watch.length === 0 && <li className="text-muted">Nothing this week.</li>}</ul></div>
                    <div><h3 className="text-sm text-good">Going well</h3><ul className="mt-1.5 grid gap-1.5">{data.good.map(item => <li key={item}>{item}</li>)}{data.good.length === 0 && <li className="text-muted">Nothing to report yet.</li>}</ul></div>
                  </div>
                )}
              </Load>
            </Card>
            <CourseworkPanel studentId={studentId} readOnly />
            <Schedule studentId={studentId} />
          </>
        }
        side={
          <>
            <AttendancePanel studentId={studentId} />
            <ExamsPanel studentId={studentId} />
            <Card title="Teachers" flush action={<ButtonLink to="/app/my-teachers" variant="quiet">Office hours</ButtonLink>}>
              <Load query={teachers}>{() => <ul className="divide-y divide-line">{teachers.items.map(item => <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-2"><span className="min-w-0"><span className="block truncate text-ink">{item.fullName}</span><span className="block truncate text-sm text-muted">{item.subject}</span></span><a href={`mailto:${item.email}`} aria-label={`Email ${item.fullName}`} title={item.email} className="grid size-8.5 place-items-center rounded-lg text-accent hover:bg-sunk"><Mail size={17} /></a></li>)}</ul>}</Load>
            </Card>
            <NoticeList />
          </>
        }
      />
    </>
  )
}
