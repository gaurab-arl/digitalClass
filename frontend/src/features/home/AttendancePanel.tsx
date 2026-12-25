import { ButtonLink, Card, Load } from '@/components/ui'
import { canMiss, isLow, mustAttend } from '@/features/attendance/allowance'
import { plural } from '@/lib/format'
import { useGet } from '@/lib/query'
import type { AttendanceSummary } from '@/types'

/** The question students actually ask: how many classes can I still miss? */
export default function AttendancePanel({ studentId }: { studentId: string }) {
  const query = useGet<AttendanceSummary>(`/students/${studentId}/attendance/`)
  return (
    <Card title="Attendance" note={query.data ? `${query.data.overall}% overall` : undefined} flush action={<ButtonLink to="/app/attendance" variant="quiet">Details</ButtonLink>}>
      <Load query={query}>
        {data => (
          <>
            <ul className="divide-y divide-line">
              {data.subjects.map(item => {
                const low = isLow(item, data.required), spare = canMiss(item, data.required)
                return (
                  <li key={item.classId} className="flex items-baseline justify-between gap-3 px-4 py-2">
                    <span className="min-w-0"><span className="block truncate text-ink">{item.subject}</span><span className={`text-sm ${low ? 'font-medium text-bad' : 'text-muted'}`}>{low ? `Attend the next ${plural(mustAttend(item, data.required), 'class', 'classes')}` : spare ? `Can miss ${spare} more` : 'Can’t miss the next one'}</span></span>
                    <span className={`font-medium tabular-nums ${low ? 'text-bad' : 'text-ink'}`}>{item.rate}%</span>
                  </li>
                )
              })}
            </ul>
            <p className="border-t border-line px-4 py-2 text-sm text-muted">You need {data.required}% in each class to sit its final exam.</p>
          </>
        )}
      </Load>
    </Card>
  )
}
