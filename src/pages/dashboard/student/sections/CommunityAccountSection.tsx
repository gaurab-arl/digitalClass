import { useState } from 'react'
import { INITIAL_ANNOUNCEMENTS, INITIAL_NOTIFICATIONS } from '../../../../data/dashboardData'
import { StudentSectionHeader } from '../components'

export type CommunityAccountKind = 'resources' | 'complaints' | 'feedback' | 'notifications' | 'profile'

export default function CommunityAccountSection({ kind }: { kind: CommunityAccountKind }) {
  const [noteText, setNoteText] = useState('')
  const [submitted, setSubmitted] = useState<string[]>([])

  if (kind === 'notifications') {
    return (
      <section className="page-stack">
        <StudentSectionHeader title="Notifications" subtitle="Academic and campus alerts for your student account." />
        <div className="surface-card">
          <ul className="student-list">
            {INITIAL_NOTIFICATIONS.map(n => (
              <li key={n.id} className="student-list-row">
                <div>
                  <strong>{n.title}</strong>
                  <p>{n.detail}</p>
                </div>
                <small>{n.timestamp}</small>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )
  }

  if (kind === 'resources') {
    return (
      <section className="page-stack">
        <StudentSectionHeader title="Resources" subtitle="Shared semester notices and reference materials." />
        <div className="surface-card">
          <ul className="student-list">
            {INITIAL_ANNOUNCEMENTS.map(a => (
              <li key={a.id} className="student-list-row">
                <div>
                  <strong>{a.title}</strong>
                  <p>{a.body}</p>
                </div>
                <small>{a.publishDate}</small>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )
  }

  if (kind === 'profile') {
    const savedName = localStorage.getItem('digitalclass-name') || 'Gaurab Aryal'
    return (
      <section className="page-stack">
        <StudentSectionHeader title="Profile" subtitle="Student workspace profile details." />
        <div className="surface-card">
          <p><strong>Name:</strong> {savedName}</p>
          <p><strong>Role:</strong> Student · Semester VI</p>
          <p><strong>Program:</strong> BSc. CSIT · Computer Science</p>
        </div>
      </section>
    )
  }

  const isComplaint = kind === 'complaints'

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!noteText.trim()) return
    setSubmitted(prev => [noteText.trim(), ...prev])
    setNoteText('')
  }

  return (
    <section className="page-stack">
      <StudentSectionHeader
        title={isComplaint ? 'Complaints' : 'Feedback'}
        subtitle={
          isComplaint
            ? 'Log a classroom or academic issue for review (local frontend state).'
            : 'Share course or workspace feedback (local frontend state).'
        }
      />
      <form className="surface-card student-form-stack" onSubmit={handleSubmit}>
        <label>
          {isComplaint ? 'Issue description' : 'Your feedback'}
          <textarea
            rows={3}
            value={noteText}
            onChange={e => setNoteText(e.target.value)}
            placeholder={isComplaint ? 'Describe the issue and location…' : 'Write your feedback…'}
          />
        </label>
        <button type="submit" className="primary-button">
          {isComplaint ? 'Submit complaint' : 'Send feedback'}
        </button>
      </form>

      {submitted.length > 0 && (
        <div className="surface-card">
          <h3>Submitted in this session</h3>
          <ul className="student-list">
            {submitted.map((entry, idx) => (
              <li key={`${idx}-${entry.slice(0, 12)}`} className="student-list-row">
                <span>{entry}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
