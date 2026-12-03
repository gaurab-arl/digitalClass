import { useState } from 'react'
import { CalendarPlus, Mail, MapPin, Phone } from 'lucide-react'
import { CHILD_TEACHERS } from '../data/parentMockData'
import type { ChildProfile, ParentMeetingRequest, ParentTeacherContact } from '../types/parent.types'
import { ParentPageHeader, StatusPill } from '../components'

interface Props {
  childrenList: ChildProfile[]
  child: ChildProfile
  onSelectChild: (id: string) => void
}

export default function ChildTeachersSection({ childrenList, child, onSelectChild }: Props) {
  const teachers = CHILD_TEACHERS[child.studentId] || []
  const [selectedTeacher, setSelectedTeacher] = useState<ParentTeacherContact | null>(null)
  const [preferredDate, setPreferredDate] = useState('2026-12-08')
  const [preferredSlot, setPreferredSlot] = useState('2:30 PM')
  const [mode, setMode] = useState<'In-Person' | 'Online Call'>('In-Person')
  const [note, setNote] = useState('')
  const [meetings, setMeetings] = useState<ParentMeetingRequest[]>([])

  function submitMeetingRequest(e: React.FormEvent) {
    e.preventDefault()
    if (!selectedTeacher) return
    setMeetings(prev => [
      {
        id: `MTG-${Date.now()}`,
        studentId: child.studentId,
        teacherId: selectedTeacher.id,
        teacherName: selectedTeacher.name,
        subject: selectedTeacher.subjectTaught,
        preferredDate,
        preferredSlot,
        mode,
        note: note.trim() || 'Discuss semester academic progress.',
        status: 'Requested',
      },
      ...prev,
    ])
    setSelectedTeacher(null)
    setNote('')
  }

  const childMeetings = meetings.filter(m => m.studentId === child.studentId)

  return (
    <div className="p-stack">
      <ParentPageHeader
        title="Faculty & Parent-Teacher Meetings"
        subtitle="Contact your child’s instructors directly or request a scheduled consultation slot."
        childrenList={childrenList}
        selectedChildId={child.studentId}
        onSelectChild={onSelectChild}
      />

      <div className="p-card-grid">
        {teachers.map(t => (
          <article key={t.id} className="p-card p-teacher-card">
            <div className="p-teacher-top">
              <div className="p-avatar-lg">{t.name.replace(/^(Dr\.|Prof\.|Ms\.|Mr\.)\s*/, '').charAt(0)}</div>
              <div>
                <h3>{t.name}</h3>
                <p>{t.designation}</p>
                <span className="p-code-tag">{t.subjectTaught}</span>
              </div>
            </div>

            <ul className="p-contact-list">
              <li><Mail size={14} /> <span>{t.email}</span></li>
              <li><Phone size={14} /> <span>{t.phone}</span></li>
              <li><MapPin size={14} /> <span>{t.officeRoom} ({t.officeHours})</span></li>
            </ul>

            <div className="p-card-footer-actions">
              <button
                type="button"
                className="p-btn p-btn-primary"
                onClick={() => setSelectedTeacher(t)}
              >
                <CalendarPlus size={15} /> Request meeting
              </button>
              <a href={`mailto:${t.email}?subject=${encodeURIComponent(`Parent inquiry regarding ${child.fullName} (${child.studentId})`)}`} className="p-btn p-btn-secondary">
                Send email
              </a>
            </div>
          </article>
        ))}
      </div>

      {selectedTeacher && (
        <form className="p-card p-form-panel" onSubmit={submitMeetingRequest}>
          <div className="p-card-head">
            <div>
              <h2>Schedule consultation with {selectedTeacher.name}</h2>
              <p>Regarding {child.fullName} · {selectedTeacher.subjectTaught}</p>
            </div>
            <button type="button" className="p-btn p-btn-ghost" onClick={() => setSelectedTeacher(null)}>Close</button>
          </div>

          <div className="p-form-grid">
            <label>
              Preferred date
              <input type="date" value={preferredDate} onChange={e => setPreferredDate(e.target.value)} required />
            </label>
            <label>
              Time slot
              <select value={preferredSlot} onChange={e => setPreferredSlot(e.target.value)}>
                <option value="11:30 AM">11:30 AM</option>
                <option value="2:30 PM">2:30 PM</option>
                <option value="3:30 PM">3:30 PM</option>
              </select>
            </label>
            <label>
              Meeting mode
              <select value={mode} onChange={e => setMode(e.target.value as 'In-Person' | 'Online Call')}>
                <option value="In-Person">In-Person ({selectedTeacher.officeRoom})</option>
                <option value="Online Call">Online Video/Phone Call</option>
              </select>
            </label>
          </div>

          <label className="p-full-label">
            Discussion agenda
            <textarea
              rows={2}
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Briefly mention what you would like to discuss…"
            />
          </label>

          <div className="p-card-footer-actions">
            <button type="submit" className="p-btn p-btn-primary">Confirm meeting request</button>
          </div>
        </form>
      )}

      {childMeetings.length > 0 && (
        <section className="p-card">
          <h2>Scheduled & Requested Meetings</h2>
          <ul className="p-list">
            {childMeetings.map(m => (
              <li key={m.id} className="p-list-item">
                <div>
                  <strong>{m.teacherName} · {m.subject}</strong>
                  <p>{m.preferredDate} at {m.preferredSlot} ({m.mode}) — {m.note}</p>
                </div>
                <StatusPill label={m.status} tone="info" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
