import { useEffect, useState } from 'react'
import { Badge, Button, Card, Empty, Load, Person, TextField } from '@/components/ui'
import { cn, isoDay, words } from '@/lib/format'
import { useGet, useSend } from '@/lib/query'
import type { Mark, Register } from '@/types'
import type { ClassTabProps } from './ClassPage'

const marks: { value: Mark; on: string }[] = [
  { value: 'present', on: 'bg-good-soft text-good' }, { value: 'late', on: 'bg-warn-soft text-warn' }, { value: 'absent', on: 'bg-bad-soft text-bad' }, { value: 'excused', on: 'bg-accent-soft text-accent' },
]

export default function AttendanceTab({ room, canManage }: ClassTabProps) {
  const [date, setDate] = useState(isoDay())
  const query = useGet<Register>(`/classes/${room.id}/attendance/`, { date })
  return (
    <div className="grid gap-5">
      <TextField label="Date" type="date" value={date} max={isoDay()} onChange={event => event.target.value && setDate(event.target.value)} className="max-w-52" />
      <Load query={query}>{register => <RegisterForm key={`${register.date}-${register.saved}`} classId={room.id} register={register} canManage={canManage} />}</Load>
    </div>
  )
}

function RegisterForm({ classId, register, canManage }: { classId: string; register: Register; canManage: boolean }) {
  const [records, setRecords] = useState(register.records)
  const { send, pending } = useSend()
  useEffect(() => setRecords(register.records), [register])
  if (records.length === 0) return <Empty title="No students to mark">Students appear here once they join the class.</Empty>
  const count = (mark: Mark) => records.filter(item => item.mark === mark).length

  return (
    <Card title="Register" flush action={<Badge tone={register.saved ? 'good' : 'warn'}>{register.saved ? 'Saved' : 'Not taken yet'}</Badge>}>
      <ul>
        {records.map(item => (
          <li key={item.studentId} className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-1.5">
            <Person name={item.studentName} detail={item.rollNo} />
            <span role="radiogroup" aria-label={`Attendance for ${item.studentName}`} className="flex rounded-lg bg-sunk p-0.5">
              {marks.map(mark => (
                <button key={mark.value} type="button" role="radio" aria-checked={item.mark === mark.value} disabled={!canManage} onClick={() => setRecords(list => list.map(row => (row.studentId === item.studentId ? { ...row, mark: mark.value } : row)))} className={cn('min-h-7 rounded-md px-2.5 text-sm font-medium', item.mark === mark.value ? mark.on : 'text-muted hover:text-ink')}>{words(mark.value)}</button>
              ))}
            </span>
          </li>
        ))}
      </ul>
      <footer className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 rounded-b-2xl border-t border-line bg-surface px-4 py-2">
        <span>{count('present')} present, {count('late')} late, {count('absent')} absent, {count('excused')} excused</span>
        {canManage && <Button disabled={pending} onClick={() => void send('PUT', `/classes/${classId}/attendance/`, { date: register.date, records: records.map(({ studentId, mark }) => ({ studentId, mark })) }, 'Attendance saved')}>Save attendance</Button>}
      </footer>
    </Card>
  )
}
