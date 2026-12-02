import { useState } from 'react'
import { INITIAL_TIMETABLE, type TimetableSlot } from '../../../../data/dashboardData'
import { DataTable, PageHeader } from '../components'

export default function TimetableSection() {
  const [slots, setSlots] = useState<TimetableSlot[]>(INITIAL_TIMETABLE)
  const [day, setDay] = useState<TimetableSlot['day']>('Wed')
  const [timeSlot, setTimeSlot] = useState('10:30 - 12:00')
  const [classSection, setClassSection] = useState('VI A')
  const [subject, setSubject] = useState('')
  const [teacher, setTeacher] = useState('')
  const [room, setRoom] = useState('')
  const [conflictWarning, setConflictWarning] = useState('')

  function handleAddSlot(e: React.FormEvent) {
    e.preventDefault()
    if (!subject.trim() || !teacher.trim() || !room.trim()) return
    const hasConflict = slots.some(
      s => s.day === day && s.timeSlot === timeSlot && (s.room.toLowerCase() === room.trim().toLowerCase() || s.teacher.toLowerCase() === teacher.trim().toLowerCase())
    )
    setConflictWarning(hasConflict ? 'Schedule conflict detected: same teacher or room already booked for that slot.' : '')
    setSlots(prev => [
      ...prev,
      {
        id: `TT-${Date.now()}`,
        day,
        timeSlot,
        department: 'Computer Science',
        classSection,
        subject: subject.trim(),
        teacher: teacher.trim(),
        room: room.trim(),
      },
    ])
    setSubject(''); setTeacher(''); setRoom('')
  }

  return (
    <section className="page-stack">
      <PageHeader title="Timetable" subtitle="Assign class periods, rooms, and instructors with automatic slot conflict checks." />
      <form className="surface-card admin-form-grid" onSubmit={handleAddSlot}>
        <select value={day} onChange={e => setDay(e.target.value as TimetableSlot['day'])}>
          {(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] as const).map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        <input value={timeSlot} onChange={e => setTimeSlot(e.target.value)} placeholder="Time slot" />
        <input value={classSection} onChange={e => setClassSection(e.target.value)} placeholder="Section" />
        <input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Subject" />
        <input value={teacher} onChange={e => setTeacher(e.target.value)} placeholder="Teacher" />
        <input value={room} onChange={e => setRoom(e.target.value)} placeholder="Room" />
        <button type="submit" className="primary-button">Add period</button>
        {conflictWarning && <p className="form-error">{conflictWarning}</p>}
      </form>
      <div className="surface-card">
        <DataTable
          rows={slots}
          getRowKey={row => row.id}
          columns={[
            { key: 'when', header: 'Day & Time', render: r => `${r.day} · ${r.timeSlot}` },
            { key: 'section', header: 'Section', render: r => r.classSection },
            { key: 'subject', header: 'Subject', render: r => <strong>{r.subject}</strong> },
            { key: 'teacher', header: 'Teacher', render: r => r.teacher },
            { key: 'room', header: 'Room', render: r => r.room },
          ]}
        />
      </div>
    </section>
  )
}
