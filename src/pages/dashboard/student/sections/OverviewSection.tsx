import { Link } from 'react-router-dom'
import { ROLE_OVERVIEWS } from '../../../../data/dashboardData'
import { StudentSectionHeader, StudentStatCard } from '../components'

export default function OverviewSection() {
  const overview = ROLE_OVERVIEWS.student

  return (
    <section className="page-stack">
      <StudentSectionHeader
        eyebrow={overview.eyebrow}
        title={overview.heading}
        subtitle={`${overview.description} (${overview.period})`}
        actions={
          <Link to="/app/student/assignments" className="primary-button">
            View assignments
          </Link>
        }
      />

      <div className="metric-grid">
        <StudentStatCard label="Classes today" value="02" meta="Next class at 09:00 AM" />
        <StudentStatCard label="Pending assignments" value="04" meta="Next due tomorrow" />
        <StudentStatCard label="Attendance rate" value="91%" meta="Above 75% threshold" />
        <StudentStatCard label="Score average" value={overview.chartHeadlineValue} meta={overview.chartDelta} />
      </div>

      <div className="dashboard-panels">
        <section className="surface-card">
          <h3>{overview.scheduleTitle}</h3>
          <ul className="student-list">
            {overview.schedule.map(slot => (
              <li key={`${slot.time}-${slot.title}`} className="student-list-row">
                <div>
                  <strong>{slot.time} · {slot.title}</strong>
                  <p>{slot.detail}</p>
                </div>
                <span>{slot.state}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="surface-card">
          <h3>{overview.actionTitle}</h3>
          <ul className="student-list">
            {overview.actionItems.map(item => (
              <li key={item.title} className="student-list-row">
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
                <small>{item.time}</small>
              </li>
            ))}
          </ul>
          <p className="demo-data-note">{overview.notice}</p>
        </section>
      </div>
    </section>
  )
}
