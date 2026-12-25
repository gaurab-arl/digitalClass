import { Link } from 'react-router-dom'
import { Button, ButtonLink, Card, Empty, Load, Table } from '@/components/ui'
import { useToGrade } from '@/features/classroom/ToGradePage'
import NoticeList from '@/features/notices/NoticeList'
import { agoInline, isoDay, plural } from '@/lib/format'
import { useAll, useGet, useSend } from '@/lib/query'
import type { AtRisk, ClassInsight, Leave, Register, Slot } from '@/types'
import HomeHeader, { HomeColumns } from './HomeHeader'
import Schedule from './Schedule'

/** Says whether today's register is done, and opens it if not. */
function RegisterAction({ classId }: { classId: string }) {
  const { data } = useGet<Register>(`/classes/${classId}/attendance/`, { date: isoDay() })
  if (!data) return null
  const present = data.records.filter(item => item.mark !== 'absent').length
  return data.saved
    ? <Link to={`/app/classes/${classId}/attendance`} className="text-sm whitespace-nowrap text-good hover:underline">{present} of {data.records.length} present</Link>
    : <ButtonLink to={`/app/classes/${classId}/attendance`} size="sm">Take attendance</ButtonLink>
}

export default function TeacherHome() {
  const { query, groups, total } = useToGrade()
  const slots = useAll<Slot>('/timetable/')
  const classes = useAll<ClassInsight>('/insights/classes/')
  const risks = useAll<AtRisk>('/insights/at-risk/')
  const leaves = useAll<Leave>('/leaves/', { status: 'pending' })
  const { send, pending } = useSend()
  const today = slots.items.filter(slot => slot.day === new Date().getDay()).length

  return (
    <>
      <HomeHeader summary={slots.data && query.data ? `${plural(today, 'class', 'classes')} today. ${plural(total, 'submission')} to grade.` : 'Loading your day.'}>
        <ButtonLink to="/app/assistant?tool=quiz" variant="secondary">Make a quiz from notes</ButtonLink>
        <ButtonLink to="/app/assistant?tool=lesson" variant="secondary">Plan a lesson</ButtonLink>
      </HomeHeader>
      <HomeColumns
        main={
          <>
            <Schedule detail={slot => `section ${slot.section}`} action={slot => <RegisterAction classId={slot.classId} />} />
            <Card title="To grade" note={query.data ? String(total) : undefined} flush>
              <Load query={query}>
                {() => groups.length === 0 ? <Empty title="All graded" /> : (
                  <Table caption="Work waiting for a mark" rows={groups.slice(0, 6)} rowKey={row => row.item.classworkId} columns={[
                    { header: 'Work', cell: row => <><Link to={`/app/classes/${row.item.classId}/work/${row.item.classworkId}`} className="font-medium text-ink hover:underline">{row.item.classworkTitle}</Link><span className="block text-sm text-muted">{row.item.className}</span></> },
                    { header: 'Waiting', align: 'right', cell: row => row.count },
                    { header: 'Oldest', wide: true, cell: row => (row.item.submittedAt ? agoInline(row.item.submittedAt).replace(/^./, letter => letter.toUpperCase()) : '') },
                    { header: 'Action', align: 'right', cell: row => <ButtonLink to={`/app/classes/${row.item.classId}/work/${row.item.classworkId}`} variant="secondary" size="sm">Grade</ButtonLink> },
                  ]} />
                )}
              </Load>
            </Card>
            <Card title="Your classes" flush action={<ButtonLink to="/app/insights" variant="quiet">Topic results</ButtonLink>}>
              <Load query={classes}>
                {() => (
                  <Table caption="Your classes" rows={classes.items} rowKey={row => row.classId} columns={[
                    { header: 'Class', cell: row => <><Link to={`/app/classes/${row.classId}`} className="font-medium text-ink hover:underline">{row.name}</Link><span className="block text-sm text-muted">Section {row.section}, {plural(row.students, 'student')}</span></> },
                    { header: 'Average', align: 'right', cell: row => (row.average === null ? '–' : `${row.average}%`) },
                    { header: 'Attendance', align: 'right', cell: row => `${row.attendance}%` },
                    { header: 'Not turned in', align: 'right', wide: true, cell: row => row.missing },
                    { header: 'Hardest topic', wide: true, cell: row => { const topic = [...row.topics].sort((a, b) => a.average - b.average)[0]; return topic ? `${topic.title}, ${topic.average}%` : '–' } },
                  ]} />
                )}
              </Load>
            </Card>
          </>
        }
        side={
          <>
            <Card title="Students to check on" note={risks.data ? String(risks.items.length) : undefined} flush action={<ButtonLink to="/app/insights" variant="quiet">Details</ButtonLink>}>
              <Load query={risks}>{() => risks.items.length === 0 ? <p className="p-4 text-muted">No warnings right now.</p> : <ul className="divide-y divide-line">{risks.items.slice(0, 5).map(item => <li key={item.studentId} className="px-4 py-2"><Link to={`/app/students/${item.studentId}`} className="font-medium text-ink hover:underline">{item.name}</Link><span className="block text-sm text-muted">{item.reasons.join(', ')}</span></li>)}</ul>}</Load>
            </Card>
            <Card title="Leave requests" note={leaves.data ? String(leaves.items.length) : undefined} flush>
              <Load query={leaves}>{() => leaves.items.length === 0 ? <p className="p-4 text-muted">None waiting.</p> : <ul className="divide-y divide-line">{leaves.items.slice(0, 4).map(item => <li key={item.id} className="px-4 py-2.5"><span className="font-medium text-ink">{item.studentName}</span><span className="block text-sm text-muted">{item.reason}</span><span className="mt-2 flex gap-2"><Button size="sm" variant="secondary" disabled={pending} onClick={() => void send('PATCH', `/leaves/${item.id}/`, { status: 'approved' }, 'Leave approved')}>Approve</Button><Button size="sm" variant="secondary" disabled={pending} onClick={() => void send('PATCH', `/leaves/${item.id}/`, { status: 'declined' }, 'Leave declined')}>Decline</Button></span></li>)}</ul>}</Load>
            </Card>
            <NoticeList />
          </>
        }
      />
    </>
  )
}
