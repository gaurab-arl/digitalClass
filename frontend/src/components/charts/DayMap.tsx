import { addDays, cn, isoDay, shortDay } from '@/lib/format'
import type { AttendanceSummary } from '@/types'

type Kind = 'all' | 'some' | 'none'
const look: Record<Kind, string> = { all: 'bg-c1', some: 'bg-c1/40', none: 'bg-c2' }

/** Six weeks of attendance, one square a day. Rows are weekdays, columns are weeks. */
export function DayMap({ log }: { log: AttendanceSummary['log'] }) {
  const today = new Date()
  const start = addDays(today, -today.getDay() - 35)
  const kindOf = (date: string): Kind | null => {
    const day = log.filter(item => item.date === date)
    if (!day.length) return null
    const absent = day.filter(item => item.mark === 'absent').length
    return absent === 0 ? 'all' : absent === day.length ? 'none' : 'some'
  }
  return (
    <figure>
      <table className="w-full table-fixed border-separate border-spacing-1.5">
        <caption className="sr-only">Attendance by day for the last six weeks</caption>
        <tbody>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((name, weekday) => (
            <tr key={name}>
              <th scope="row" className="w-10 text-left text-[13px] font-medium text-muted">{name}</th>
              {[0, 1, 2, 3, 4, 5].map(week => {
                const date = isoDay(addDays(start, week * 7 + weekday)), kind = kindOf(date)
                const text = `${shortDay(date)}: ${kind === 'all' ? 'present all day' : kind === 'some' ? 'missed a class' : kind === 'none' ? 'absent' : 'no classes recorded'}`
                return <td key={week} title={text} className={cn('h-7 rounded-md', kind ? look[kind] : 'bg-accent-soft/60')}><span className="sr-only">{text}</span></td>
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
        {([['all', 'Present'], ['some', 'Missed a class'], ['none', 'Absent']] as const).map(([kind, label]) => <span key={kind} className="flex items-center gap-1.5"><span className={cn('size-3 rounded', look[kind])} />{label}</span>)}
      </figcaption>
    </figure>
  )
}
