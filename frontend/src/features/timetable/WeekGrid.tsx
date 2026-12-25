import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { DAYS, clock, cn, toMinutes } from '@/lib/format'
import type { Slot } from '@/types'
import { lanes } from './lanes'

const HOUR = 58 // pixels per hour
type Props = { slots: Slot[]; onEdit?: (slot: Slot) => void }

function SlotBlock({ slot, onEdit, className, style }: { slot: Slot; onEdit?: Props['onEdit']; className?: string; style?: CSSProperties }) {
  const look = cn('block overflow-hidden rounded-lg border border-accent/25 bg-accent-soft p-2 text-left text-[13px] leading-snug text-body hover:border-accent', className)
  const content = (
    <>
      <span className="line-clamp-2 font-semibold text-ink">{slot.subject}</span>
      <span className="block truncate">{clock(slot.start)} to {clock(slot.end)}</span>
      <span className="block truncate">{slot.room}, {onEdit ? slot.teacherName : slot.section}</span>
    </>
  )
  return onEdit
    ? <button type="button" onClick={() => onEdit(slot)} className={look} style={style} title={`Edit ${slot.subject}`}>{content}</button>
    : <Link to={`/app/classes/${slot.classId}`} className={look} style={style}>{content}</Link>
}

export function WeekGrid({ slots, onEdit }: Props) {
  const from = Math.min(...slots.map(slot => Math.floor(toMinutes(slot.start) / 60)))
  const to = Math.max(...slots.map(slot => Math.ceil(toMinutes(slot.end) / 60)))
  const hours = Array.from({ length: to - from }, (_, index) => from + index)
  const today = new Date().getDay()
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface max-md:hidden">
      <div className="grid grid-cols-[64px_repeat(6,1fr)] border-b border-line">
        <span />
        {DAYS.map((name, index) => <h2 key={name} className={cn('py-2 text-center text-sm', index === today && 'text-accent')}>{name}{index === today && <span className="sr-only"> (today)</span>}</h2>)}
      </div>
      <div className="grid grid-cols-[64px_repeat(6,1fr)]">
        <div className="relative" style={{ height: hours.length * HOUR }}>
          {hours.map((hour, index) => <span key={hour} className="absolute right-2.5 pt-1 text-[13px] text-muted" style={{ top: index * HOUR }}>{clock(`${hour}:00`).replace(':00', '')}</span>)}
        </div>
        {DAYS.map((name, day) => (
          <div key={name} className={cn('relative border-l border-line', day === today && 'bg-sunk')}>
            {hours.slice(1).map((hour, index) => <span key={hour} aria-hidden className="absolute inset-x-0 border-t border-line/70" style={{ top: (index + 1) * HOUR }} />)}
            {lanes(slots.filter(slot => slot.day === day)).map(({ slot, lane, count }) => (
              <SlotBlock key={slot.id} slot={slot} onEdit={onEdit} className="absolute" style={{
                top: (toMinutes(slot.start) / 60 - from) * HOUR + 2,
                height: ((toMinutes(slot.end) - toMinutes(slot.start)) / 60) * HOUR - 4,
                left: `calc(${(100 * lane) / count}% + 3px)`, width: `calc(${100 / count}% - 6px)`,
              }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/** On a phone the week becomes a list by day. */
export function DayList({ slots, onEdit }: Props) {
  return (
    <div className="grid gap-5 md:hidden">
      {DAYS.map((name, day) => {
        const list = slots.filter(slot => slot.day === day)
        return list.length > 0 && (
          <section key={name}>
            <h2 className="mb-2 text-lg">{name}</h2>
            <div className="grid gap-2">{list.map(slot => <SlotBlock key={slot.id} slot={slot} onEdit={onEdit} className="w-full p-4" />)}</div>
          </section>
        )
      })}
    </div>
  )
}
