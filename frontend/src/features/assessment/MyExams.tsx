import { Printer } from 'lucide-react'
import { Button, Card, Empty, Load, PageHeader, Status } from '@/components/ui'
import { useActiveStudent } from '@/features/auth/ActiveStudent'
import { useAuth } from '@/features/auth/AuthProvider'
import { clock, day, firstName, isoDay } from '@/lib/format'
import { useAll } from '@/lib/query'
import type { Exam } from '@/types'

const countdown = (date: string) => {
  const days = Math.round((Date.parse(date) - Date.parse(isoDay())) / 86_400_000)
  return days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : `In ${days} days`
}

export default function MyExams() {
  const { user } = useAuth()
  const { studentId, name } = useActiveStudent()
  const query = useAll<Exam>(studentId && `/students/${studentId}/exams/`)
  const upcoming = query.items.filter(item => item.date >= isoDay())
  const past = query.items.filter(item => item.date < isoDay())
  return (
    <>
      <PageHeader title={user!.role === 'parent' ? `${firstName(name)}’s exams` : 'Exams'} description="Arrive 15 minutes early and bring your college ID card.">
        <Button variant="secondary" className="no-print" onClick={() => window.print()}><Printer size={17} /> Print routine</Button>
      </PageHeader>
      <Load query={query}>
        {() => (
          <div className="grid gap-5">
            {upcoming.length === 0 ? <Empty title="No exams scheduled">The routine appears here when the college publishes it.</Empty> : (
              <ol className="overflow-hidden rounded-2xl border border-line bg-surface">
                {upcoming.map(item => {
                  const [number, month] = day(item.date).split(' ')
                  return (
                    <li key={item.id} className="flex items-center gap-4 border-b border-line px-4 py-2.5 last:border-0">
                      <span className="w-14 shrink-0 text-center"><span className="block text-xl leading-tight font-semibold text-ink">{number}</span><span className="text-sm text-muted">{month}</span></span>
                      <span className="min-w-0 flex-1"><span className="block font-medium text-ink">{item.subject}</span><span className="text-sm">{item.title}. {clock(item.start)} to {clock(item.end)}, {item.room}</span></span>
                      <span className="text-right text-sm whitespace-nowrap">{countdown(item.date)}</span>
                    </li>
                  )
                })}
              </ol>
            )}
            {past.length > 0 && (
              <Card title="Earlier exams">
                <ul className="grid gap-3">{past.map(item => <li key={item.id} className="flex items-center justify-between gap-3"><span><span className="font-semibold text-ink">{item.subject}</span>, {item.title.toLowerCase()}, {day(item.date)}</span><Status value={item.status} /></li>)}</ul>
              </Card>
            )}
          </div>
        )}
      </Load>
    </>
  )
}
