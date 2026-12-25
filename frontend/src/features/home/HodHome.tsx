import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Bar, Button, ButtonLink, Card, Empty, Load, Table } from '@/components/ui'
import NoticeList from '@/features/notices/NoticeList'
import { DAYS, clock, day, isoDay, plural } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { AtRisk, Clash, FacultyLoad, Leave, SyllabusItem, Term } from '@/types'
import HomeHeader, { HomeColumns } from './HomeHeader'

type Decision = { id: string; kind: string; title: string; detail: string; actions: ReactNode }

/** Share of the current term that has passed, which is what syllabus coverage is measured against. */
function termShare(terms: Term[]) {
  const term = terms.find(item => item.status === 'current')
  if (!term) return null
  const start = Date.parse(term.startsOn), end = Date.parse(term.endsOn)
  return Math.round(Math.max(0, Math.min(1, (Date.parse(isoDay()) - start) / (end - start))) * 100)
}

export default function HodHome() {
  const clashes = useAll<Clash>('/timetable/clashes/')
  const loads = useAll<FacultyLoad>('/faculty-loads/')
  const leaves = useAll<Leave>('/leaves/', { status: 'pending' })
  const syllabus = useAll<SyllabusItem>('/syllabus/')
  const terms = useAll<Term>('/terms/')
  const risks = useAll<AtRisk>('/insights/at-risk/')
  const { send, pending } = useSend()
  const elapsed = termShare(terms.items)
  const loaded = clashes.data && loads.data && leaves.data

  const decisions: Decision[] = [
    ...clashes.items.map(item => ({ id: item.id, kind: 'Clash', title: item.detail, detail: `${DAYS[item.day]}, ${clock(item.start)}: ${item.slots.map(slot => slot.subject).join(' and ')}`, actions: <ButtonLink to="/app/timetable" size="sm" variant="secondary">Fix</ButtonLink> })),
    ...leaves.items.map(item => ({ id: item.id, kind: 'Leave', title: item.studentName, detail: `${item.reason}, ${day(item.startsOn)}`, actions: <><Button size="sm" variant="secondary" disabled={pending} onClick={() => void send('PATCH', `/leaves/${item.id}/`, { status: 'approved' }, 'Leave approved')}>Approve</Button><Button size="sm" variant="secondary" disabled={pending} onClick={() => void send('PATCH', `/leaves/${item.id}/`, { status: 'declined' }, 'Leave declined')}>Decline</Button></> })),
    ...loads.items.filter(item => !item.confirmed).map(item => ({ id: item.id, kind: 'Teaching load', title: item.teacherName, detail: `${item.weeklyHours} hours a week, target ${item.targetHours}`, actions: <Button size="sm" variant="secondary" disabled={pending} onClick={() => void send('PATCH', `/faculty-loads/${item.id}/`, { confirmed: true }, `Confirmed ${item.teacherName}’s load`)}>Confirm</Button> })),
  ]

  return (
    <>
      <HomeHeader summary={loaded ? `${plural(decisions.length, 'decision')} waiting for you.` : 'Loading your department.'}><ButtonLink to="/app/timetable" variant="secondary">Timetable</ButtonLink><ButtonLink to="/app/reports" variant="secondary">Reports</ButtonLink></HomeHeader>
      <HomeColumns
        main={
          <>
            <Card title="Decisions" note={loaded ? String(decisions.length) : undefined} flush>
              <Load query={clashes}>
                {() => decisions.length === 0 ? <Empty title="Nothing is waiting" /> : (
                  <Table caption="Decisions waiting" rows={decisions} rowKey={row => row.id} columns={[
                    { header: 'Type', wide: true, cell: row => <span className="whitespace-nowrap">{row.kind}</span> },
                    { header: 'About', cell: row => <><span className="font-medium text-ink">{row.title}</span><span className="block text-sm text-muted">{row.detail}</span></> },
                    { header: 'Action', align: 'right', cell: row => <span className="flex justify-end gap-2">{row.actions}</span> },
                  ]} />
                )}
              </Load>
            </Card>
            <Card title="Syllabus coverage" note={elapsed === null ? undefined : `${elapsed}% of the term has passed`} flush action={<ButtonLink to="/app/syllabus" variant="quiet">Approve papers</ButtonLink>}>
              <Load query={syllabus}>
                {() => (
                  <Table caption="Syllabus coverage by class" rows={syllabus.items.filter(item => item.topicsTotal)} rowKey={row => row.id} columns={[
                    { header: 'Class', cell: row => <><Link to={`/app/classes/${row.classId}/syllabus`} className="font-medium text-ink hover:underline">{row.subject}</Link><span className="block text-sm text-muted">{row.section}, {row.teacherName}</span></> },
                    { header: 'Topics taught', cell: row => <span className="flex min-w-36 items-center gap-3"><span className="flex-1"><Bar value={(100 * row.topicsDone) / row.topicsTotal} label={`${row.subject} coverage`} /></span><span className="tabular-nums">{row.topicsDone} of {row.topicsTotal}</span></span> },
                    { header: 'Pace', wide: true, cell: row => { const gap = elapsed === null ? 0 : elapsed - (100 * row.topicsDone) / row.topicsTotal; return gap > 10 ? <span className="font-medium text-warn">Behind</span> : gap < -10 ? 'Ahead' : 'On time' } },
                    { header: 'Exam paper', wide: true, cell: row => (row.paperApproved ? 'Approved' : 'Not approved') },
                  ]} />
                )}
              </Load>
            </Card>
          </>
        }
        side={
          <>
            <Card title="Students at risk" note={risks.data ? String(risks.items.length) : undefined} flush action={<ButtonLink to="/app/insights" variant="quiet">Details</ButtonLink>}>
              <Load query={risks}>{() => risks.items.length === 0 ? <p className="p-4 text-muted">No warnings right now.</p> : <ul className="divide-y divide-line">{risks.items.slice(0, 6).map(item => <li key={item.studentId} className="px-4 py-2"><span className="flex justify-between gap-3"><Link to={`/app/students/${item.studentId}`} className="truncate font-medium text-ink hover:underline">{item.name}</Link><span className="text-sm text-muted">{item.section}</span></span><span className="block text-sm text-muted">{item.reasons.join(', ')}</span></li>)}</ul>}</Load>
            </Card>
            <Card title="Teaching hours" flush action={<ButtonLink to="/app/faculty-load" variant="quiet">Manage</ButtonLink>}>
              <Load query={loads}>{() => <ul className="divide-y divide-line">{loads.items.map(item => { const gap = item.weeklyHours - item.targetHours; return <li key={item.id} className="flex items-baseline justify-between gap-3 px-4 py-2"><span className="truncate text-ink">{item.teacherName}</span><span className={`text-sm whitespace-nowrap ${gap > 0 ? 'font-medium text-warn' : 'text-muted'}`}>{item.weeklyHours} of {item.targetHours}{gap > 0 && `, ${gap} over`}</span></li> })}</ul>}</Load>
            </Card>
            <NoticeList />
          </>
        }
      />
    </>
  )
}
