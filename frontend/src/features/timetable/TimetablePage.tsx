import { useState } from 'react'
import { Plus, Printer } from 'lucide-react'
import { Button, Empty, Load, PageHeader, compactInputClass } from '@/components/ui'
import { useActiveStudent } from '@/features/auth/ActiveStudent'
import { useAuth } from '@/features/auth/AuthProvider'
import { DAYS, clock, firstName, plural } from '@/lib/format'
import { useAll } from '@/lib/query'
import type { Clash, Slot } from '@/types'
import SlotForm from './SlotForm'
import { DayList, WeekGrid } from './WeekGrid'

export default function TimetablePage() {
  const { user } = useAuth()
  const { studentId, name } = useActiveStudent()
  const manages = user!.role === 'admin' || user!.role === 'hod'
  const [section, setSection] = useState('')
  const [editing, setEditing] = useState<Slot | 'new' | null>(null)
  const query = useAll<Slot>('/timetable/', { student: studentId })
  const clashes = useAll<Clash>(manages ? '/timetable/clashes/' : null)
  const sections = [...new Set(query.items.map(slot => slot.section))].sort()
  // A whole college on one grid is unreadable, so managers start on one section.
  const chosen = manages ? section || sections[0] : 'all'
  const slots = query.items.filter(slot => chosen === 'all' || slot.section === chosen)
  const onEdit = manages ? setEditing : undefined

  return (
    <>
      <PageHeader title={user!.role === 'parent' ? `${firstName(name)}’s timetable` : 'Timetable'} description={manages ? 'Room, teacher and section clashes are checked when you save.' : undefined}>
        {manages && (
          <select aria-label="Section" value={chosen} onChange={event => setSection(event.target.value)} className={compactInputClass}>
            {sections.map(item => <option key={item} value={item}>Section {item}</option>)}
            <option value="all">All sections</option>
          </select>
        )}
        <Button variant="secondary" className="no-print" onClick={() => window.print()}><Printer size={17} /> Print</Button>
        {manages && <Button className="no-print" onClick={() => setEditing('new')}><Plus size={18} /> Add period</Button>}
      </PageHeader>

      {clashes.items.length > 0 && (
        <section className="no-print mb-6 rounded-2xl bg-warn-soft p-5 text-warn">
          <h2 className="text-lg text-current">{plural(clashes.items.length, 'clash', 'clashes')} to fix</h2>
          <ul className="mt-2 grid gap-3">
            {clashes.items.map(clash => (
              <li key={clash.id} className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="mr-auto font-medium">{clash.detail} on {DAYS[clash.day]} at {clock(clash.start)}</span>
                {clash.slots.map(slot => <Button key={slot.id} variant="secondary" size="sm" className="max-w-full truncate" onClick={() => setEditing(slot)}>Move {slot.subject}</Button>)}
              </li>
            ))}
          </ul>
        </section>
      )}

      <Load query={query}>
        {() => slots.length === 0
          ? <Empty title="No classes scheduled">{manages ? 'Add the first period to build this timetable.' : 'The college office adds class times.'}</Empty>
          : <><WeekGrid slots={slots} onEdit={onEdit} /><DayList slots={slots} onEdit={onEdit} /></>}
      </Load>
      {editing && <SlotForm slot={editing} onClose={() => setEditing(null)} />}
    </>
  )
}
