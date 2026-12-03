import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CHILD_SUBJECTS,
  INITIAL_GUARDIAN_PROFILE,
  INITIAL_PARENT_NOTIFICATIONS,
} from '../data/parentMockData'
import type { ChildProfile, GuardianAccountProfile, ParentNotificationRecord } from '../types/parent.types'
import { ParentPageHeader, StatusPill } from '../components'

interface Props {
  kind: 'summary' | 'notifications' | 'profile'
  childrenList: ChildProfile[]
  child: ChildProfile
  onSelectChild: (id: string) => void
}

export default function ParentInsightsAndAccountSections({ kind, childrenList, child, onSelectChild }: Props) {
  const [notifications, setNotifications] = useState<ParentNotificationRecord[]>(INITIAL_PARENT_NOTIFICATIONS)
  const [profile, setProfile] = useState<GuardianAccountProfile>(INITIAL_GUARDIAN_PROFILE)
  const [savedNotice, setSavedNotice] = useState(false)

  if (kind === 'summary') {
    const subjects = CHILD_SUBJECTS[child.studentId] || []
    const weakSubjects = subjects.filter(s => s.attendancePercent < 80 || s.internalMarks < 18)

    return (
      <div className="p-stack">
        <ParentPageHeader
          title="Academic Progress Briefing"
          subtitle="Structured term briefing highlighting strengths, risk indicators, and recommended follow-ups."
          childrenList={childrenList}
          selectedChildId={child.studentId}
          onSelectChild={onSelectChild}
        />

        <div className="p-two-col">
          <section className="p-card">
            <h2>Term Standing Briefing · {child.fullName}</h2>
            <p className="p-body-copy">
              {child.fullName} is enrolled in <strong>{child.program} ({child.semester})</strong> with a cumulative GPA of{' '}
              <strong>{child.cgpa.toFixed(2)}</strong> and overall attendance of <strong>{child.attendancePercent}%</strong>.
            </p>
            <ul className="p-list">
              <li className="p-list-item">
                <div>
                  <strong>Attendance standing</strong>
                  <p>
                    {child.attendancePercent >= 75
                      ? 'Meets the 75% college threshold across active courses.'
                      : 'Currently below 75%. Immediate attendance improvement is needed before board exams.'}
                  </p>
                </div>
                <StatusPill label={child.attendancePercent >= 75 ? 'Healthy' : 'Action Needed'} tone={child.attendancePercent >= 75 ? 'success' : 'danger'} />
              </li>
              <li className="p-list-item">
                <div>
                  <strong>Subjects needing focus</strong>
                  <p>
                    {weakSubjects.length === 0
                      ? 'All enrolled subjects are above 80% attendance and 72% internal marks.'
                      : weakSubjects.map(s => `${s.name} (${s.attendancePercent}% attendance)`).join(', ')}
                  </p>
                </div>
              </li>
            </ul>
          </section>

          <section className="p-card">
            <h2>Recommended Guardian Next Steps</h2>
            <ul className="p-list">
              <li className="p-list-item">
                <div>
                  <strong>Review pending coursework deadlines</strong>
                  <p>Ensure upcoming lab reports and problem sets are submitted on time.</p>
                </div>
                <Link to="/app/parent/assignments" className="p-btn p-btn-secondary">Open coursework</Link>
              </li>
              <li className="p-list-item">
                <div>
                  <strong>Connect with faculty advisor</strong>
                  <p>Book a short check-in with {child.advisorName} during office hours.</p>
                </div>
                <Link to="/app/parent/teachers" className="p-btn p-btn-secondary">Schedule</Link>
              </li>
            </ul>
          </section>
        </div>
      </div>
    )
  }

  if (kind === 'notifications') {
    const items = notifications.filter(n => n.studentId === child.studentId)
    return (
      <div className="p-stack">
        <ParentPageHeader
          title="Parent Alerts & Notifications"
          subtitle="Attendance warnings, published grades, exam schedules, and fee reminders."
          childrenList={childrenList}
          selectedChildId={child.studentId}
          onSelectChild={onSelectChild}
          actions={
            <button
              type="button"
              className="p-btn p-btn-secondary"
              onClick={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
            >
              Mark all read
            </button>
          }
        />

        <div className="p-card">
          <ul className="p-list">
            {items.map(item => (
              <li key={item.id} className="p-list-item">
                <div>
                  <div className="p-row-title">
                    <strong>{item.title}</strong>
                    <StatusPill label={item.category} tone={item.read ? 'neutral' : 'info'} />
                  </div>
                  <p>{item.message}</p>
                  <small>{item.createdAt}</small>
                </div>
                {item.actionPath && (
                  <Link to={item.actionPath} className="p-btn p-btn-ghost">View</Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  function saveGuardianProfile(e: React.FormEvent) {
    e.preventDefault()
    setSavedNotice(true)
  }

  return (
    <div className="p-stack">
      <ParentPageHeader
        title="Guardian Profile & Alert Preferences"
        subtitle="Manage contact details and choose when you receive attendance or fee notifications."
        childrenList={childrenList}
        selectedChildId={child.studentId}
        onSelectChild={onSelectChild}
      />

      <form className="p-card p-form-stack" onSubmit={saveGuardianProfile}>
        <div className="p-form-grid">
          <label>
            Guardian full name
            <input value={profile.fullName} onChange={e => setProfile({ ...profile, fullName: e.target.value })} />
          </label>
          <label>
            Relationship
            <input value={profile.relation} onChange={e => setProfile({ ...profile, relation: e.target.value })} />
          </label>
          <label>
            Primary email
            <input type="email" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} />
          </label>
          <label>
            Primary phone
            <input value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} />
          </label>
          <label>
            Emergency alternate phone
            <input value={profile.alternatePhone} onChange={e => setProfile({ ...profile, alternatePhone: e.target.value })} />
          </label>
          <label>
            Attendance alert threshold (%)
            <input
              type="number"
              min={50}
              max={95}
              value={profile.lowAttendanceAlertThreshold}
              onChange={e => setProfile({ ...profile, lowAttendanceAlertThreshold: Number(e.target.value) })}
            />
          </label>
        </div>

        <label>
          Residential address
          <input value={profile.address} onChange={e => setProfile({ ...profile, address: e.target.value })} />
        </label>

        <div className="p-checkbox-row">
          <label className="p-check">
            <input
              type="checkbox"
              checked={profile.notifyByEmail}
              onChange={e => setProfile({ ...profile, notifyByEmail: e.target.checked })}
            />
            <span>Receive email digests for grades & fee receipts</span>
          </label>
          <label className="p-check">
            <input
              type="checkbox"
              checked={profile.notifyBySms}
              onChange={e => setProfile({ ...profile, notifyBySms: e.target.checked })}
            />
            <span>Receive instant SMS alerts for unexcused absences</span>
          </label>
        </div>

        <div className="p-card-footer-actions">
          <button type="submit" className="p-btn p-btn-primary">Save preferences</button>
          {savedNotice && <small>Saved to local frontend state.</small>}
        </div>
      </form>
    </div>
  )
}
