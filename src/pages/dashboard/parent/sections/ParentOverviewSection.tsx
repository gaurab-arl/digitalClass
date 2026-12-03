import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowUpRight, CalendarClock, CheckCircle2, CreditCard, GraduationCap } from 'lucide-react'
import {
  CHILD_TESTS,
  INITIAL_ASSIGNMENTS,
  INITIAL_PARENT_NOTIFICATIONS,
} from '../data/parentMockData'
import type { ChildProfile } from '../types/parent.types'
import { ParentPageHeader, ProgressBar, StatusPill } from '../components'

interface Props {
  childrenList: ChildProfile[]
  child: ChildProfile
  onSelectChild: (id: string) => void
}

export default function ParentOverviewSection({ childrenList, child, onSelectChild }: Props) {
  const pendingAssignments = INITIAL_ASSIGNMENTS.filter(
    a => a.studentId === child.studentId && (a.submissionState === 'Pending' || a.submissionState === 'Late')
  )
  const upcomingTests = CHILD_TESTS.filter(t => t.studentId === child.studentId && t.status === 'Upcoming')
  const unreadAlerts = INITIAL_PARENT_NOTIFICATIONS.filter(n => n.studentId === child.studentId && !n.read)

  return (
    <div className="p-stack">
      <ParentPageHeader
        title="Parent Overview"
        subtitle="Real-time academic standing, attendance eligibility, upcoming deadlines, and action items for your child."
        childrenList={childrenList}
        selectedChildId={child.studentId}
        onSelectChild={onSelectChild}
      />

      {child.attendancePercent < 75 && (
        <div className="p-alert-banner p-alert-warning" role="status">
          <AlertTriangle size={18} />
          <div>
            <strong>Attendance eligibility alert for {child.fullName}</strong>
            <p>Current attendance is {child.attendancePercent}%, below the 75% college minimum required to sit for board examinations.</p>
          </div>
          <Link to="/app/parent/attendance" className="p-btn p-btn-secondary">Review attendance</Link>
        </div>
      )}

      <div className="p-kpi-grid">
        <article className="p-card p-kpi">
          <div className="p-kpi-top">
            <span>Attendance rate</span>
            <CheckCircle2 size={16} />
          </div>
          <strong className="p-kpi-num">{child.attendancePercent}%</strong>
          <ProgressBar value={child.attendancePercent} />
        </article>

        <article className="p-card p-kpi">
          <div className="p-kpi-top">
            <span>Current CGPA</span>
            <GraduationCap size={16} />
          </div>
          <strong className="p-kpi-num">{child.cgpa.toFixed(2)}</strong>
          <small>Term SGPA {child.sgpaCurrent.toFixed(2)} · {child.creditsEarned}/{child.creditsTotal} credits</small>
        </article>

        <article className="p-card p-kpi">
          <div className="p-kpi-top">
            <span>Pending coursework</span>
            <CalendarClock size={16} />
          </div>
          <strong className="p-kpi-num">{pendingAssignments.length}</strong>
          <small>{upcomingTests.length} upcoming class test scheduled</small>
        </article>

        <article className="p-card p-kpi">
          <div className="p-kpi-top">
            <span>Tuition fee balance</span>
            <CreditCard size={16} />
          </div>
          <strong className="p-kpi-num">
            {child.feeDueAmount > 0 ? `NPR ${child.feeDueAmount.toLocaleString()}` : 'Clear'}
          </strong>
          <small>{child.feeDueAmount > 0 ? `Due by ${child.feeDueDate}` : 'All term dues settled'}</small>
        </article>
      </div>

      <div className="p-two-col">
        <section className="p-card">
          <div className="p-card-head">
            <div>
              <h2>Action items needing parent attention</h2>
              <p>Deadlines, unacknowledged feedback, and unread notices</p>
            </div>
            <Link to="/app/parent/assignments" className="p-link">All coursework <ArrowUpRight size={14} /></Link>
          </div>

          <ul className="p-list">
            {pendingAssignments.map(item => (
              <li key={item.id} className="p-list-item">
                <div>
                  <div className="p-row-title">
                    <strong>{item.title}</strong>
                    <StatusPill
                      label={item.submissionState}
                      tone={item.submissionState === 'Late' ? 'danger' : 'warning'}
                    />
                  </div>
                  <small>{item.subjectCode} · {item.subjectName} · Due {item.dueDate}</small>
                </div>
                <Link to="/app/parent/assignments" className="p-btn p-btn-ghost">Inspect</Link>
              </li>
            ))}
            {unreadAlerts.map(alert => (
              <li key={alert.id} className="p-list-item">
                <div>
                  <div className="p-row-title">
                    <strong>{alert.title}</strong>
                    <StatusPill label={alert.category} tone="info" />
                  </div>
                  <small>{alert.message}</small>
                </div>
                <Link to={alert.actionPath || '/app/parent/notifications'} className="p-btn p-btn-ghost">Open</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="p-card">
          <div className="p-card-head">
            <div>
              <h2>Academic profile & advisor</h2>
              <p>Enrollment record and primary faculty point of contact</p>
            </div>
            <StatusPill
              label={child.standing}
              tone={child.standing === 'Good Standing' ? 'success' : 'warning'}
            />
          </div>

          <dl className="p-kv-grid">
            <div><dt>Student ID</dt><dd>{child.studentId}</dd></div>
            <div><dt>Roll Number</dt><dd>{child.rollNumber}</dd></div>
            <div><dt>Program</dt><dd>{child.program}</dd></div>
            <div><dt>Semester & Section</dt><dd>{child.semester} · {child.section}</dd></div>
            <div><dt>Faculty Advisor</dt><dd>{child.advisorName}</dd></div>
            <div><dt>Advisor Email</dt><dd>{child.advisorEmail}</dd></div>
          </dl>

          <div className="p-card-footer-actions">
            <Link to="/app/parent/student-overview" className="p-btn p-btn-secondary">Full student dossier</Link>
            <Link to="/app/parent/teachers" className="p-btn p-btn-primary">Message or book teacher</Link>
          </div>
        </section>
      </div>
    </div>
  )
}
