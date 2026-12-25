import { ButtonLink, Card, Load } from '@/components/ui'
import { clock, isoDay, shortDay } from '@/lib/format'
import { useAll } from '@/lib/query'
import type { Exam } from '@/types'

export default function ExamsPanel({ studentId }: { studentId: string }) {
  const query = useAll<Exam>(`/students/${studentId}/exams/`)
  const next = query.items.filter(item => item.date >= isoDay()).slice(0, 4)
  const daysTo = (date: string) => Math.round((Date.parse(date) - Date.parse(isoDay())) / 86_400_000)
  return (
    <Card title="Next exams" flush action={<ButtonLink to="/app/exams" variant="quiet">Routine</ButtonLink>}>
      <Load query={query}>
        {() => next.length === 0 ? <p className="p-4 text-muted">No exams are scheduled.</p> : (
          <ul className="divide-y divide-line">
            {next.map(item => <li key={item.id} className="flex items-baseline justify-between gap-3 px-4 py-2"><span className="min-w-0"><span className="block truncate text-ink">{item.subject}</span><span className="block truncate text-sm text-muted">{shortDay(item.date)}, {clock(item.start)}, {item.room}</span></span><span className="text-sm whitespace-nowrap text-ink">{daysTo(item.date)} days</span></li>)}
          </ul>
        )}
      </Load>
    </Card>
  )
}
