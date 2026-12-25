import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Badge, ButtonLink, Card, Load } from '@/components/ui'
import { DAYS, clock, cn, plural, toMinutes } from '@/lib/format'
import { useAll } from '@/lib/query'
import type { Slot } from '@/types'

type Props = { studentId?: string | null; /** What to print under the class name. */ detail?: (slot: Slot) => string; /** Shown at the end of each of today's rows. */ action?: (slot: Slot) => ReactNode }

/** Today's classes. When there are none left to show, the next teaching day. */
export default function Schedule({ studentId, detail = slot => slot.teacherName, action }: Props) {
  const query = useAll<Slot>('/timetable/', { student: studentId })
  const now = new Date(), minutes = now.getHours() * 60 + now.getMinutes(), weekday = now.getDay()
  const isToday = query.items.some(slot => slot.day === weekday)
  const day = isToday ? weekday : [1, 2, 3, 4, 5, 6].map(step => (weekday + step) % 7).find(step => query.items.some(slot => slot.day === step))
  const slots = query.items.filter(slot => slot.day === day)
  const next = isToday ? slots.find(slot => toMinutes(slot.start) > minutes) : undefined

  return (
    <Card title={isToday || day === undefined ? 'Today’s classes' : `${DAYS[day]}’s classes`} note={slots.length ? (isToday ? plural(slots.length, 'class', 'classes') : 'None today') : undefined} flush action={<ButtonLink to="/app/timetable" variant="quiet">Timetable</ButtonLink>}>
      <Load query={query} rows={2}>
        {() => slots.length === 0 ? <p className="p-4 text-muted">No class times are set yet. The college office adds them.</p> : (
          <ol className="divide-y divide-line">
            {slots.map(slot => {
              const live = isToday && toMinutes(slot.start) <= minutes && toMinutes(slot.end) > minutes, over = isToday && toMinutes(slot.end) <= minutes
              return (
                <li key={slot.id} className={cn('grid grid-cols-[76px_minmax(0,1fr)_auto] items-center gap-x-3 px-4 py-2.5', live && 'bg-accent-soft')}>
                  <span className="text-sm leading-tight tabular-nums"><span className={cn('block font-medium', over ? 'text-muted' : 'text-ink')}>{clock(slot.start)}</span><span className="text-muted">{clock(slot.end)}</span></span>
                  <span className="min-w-0"><Link to={`/app/classes/${slot.classId}`} className={cn('block truncate font-medium hover:underline', over ? 'text-body' : 'text-ink')}>{slot.subject}</Link><span className="block truncate text-sm text-muted">{slot.room}, {detail(slot)}</span></span>
                  <span className="flex items-center gap-2">{live ? <Badge tone="accent">Now</Badge> : slot === next ? <Badge>Next</Badge> : null}{isToday && action?.(slot)}</span>
                </li>
              )
            })}
          </ol>
        )}
      </Load>
    </Card>
  )
}
