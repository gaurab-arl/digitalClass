import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CalendarClock, CheckCircle2, Sparkles } from 'lucide-react'
import { ROLE_OVERVIEWS } from '../../../../data/dashboardData'
import { StudentStatCard } from '../components'

export default function OverviewSection() {
  const overview = ROLE_OVERVIEWS.student

  return (
    <section className="page-stack">
      <header className="dc-hero-banner">
        <div className="dc-hero-banner-copy">
          <span className="dc-hero-banner-eyebrow">
            <Sparkles size={13} /> {overview.eyebrow}
          </span>
          <h1>{overview.heading}</h1>
          <p>{overview.description} ({overview.period})</p>
        </div>
        <div className="dc-hero-banner-actions">
          <Link to="/app/student/assignments" className="primary-button">
            View assignments <ArrowRight size={15} />
          </Link>
          <Link to="/app/student/assistant" className="secondary-button">
            <Sparkles size={15} /> AI study space
          </Link>
        </div>
      </header>

      <div className="metric-grid">
        <StudentStatCard label="Classes today" value="02" meta="Next class at 09:00 AM" />
        <StudentStatCard label="Pending assignments" value="04" meta="Next due tomorrow" />
        <StudentStatCard label="Attendance rate" value="91%" meta="Above 75% threshold" />
        <StudentStatCard label="Score average" value={overview.chartHeadlineValue} meta={overview.chartDelta} />
      </div>

      <div className="dc-stream-grid">
        <section className="surface-card">
          <div className="dc-section-head">
            <div>
              <h3>{overview.scheduleTitle}</h3>
              <p>Your live classes and study blocks for today</p>
            </div>
            <Link to="/app/student/classes" className="plain-button">
              <BookOpen size={14} /> All classes
            </Link>
          </div>
          <ul className="student-list">
            {overview.schedule.map(slot => (
              <li key={`${slot.time}-${slot.title}`} className="student-list-row">
                <div>
                  <strong>{slot.time} · {slot.title}</strong>
                  <p>{slot.detail}</p>
                </div>
                <span className="role-pill">{slot.state}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="surface-card">
          <div className="dc-section-head">
            <div>
              <h3>{overview.actionTitle}</h3>
              <p>Upcoming deadlines and reminders</p>
            </div>
            <CalendarClock size={18} className="text-[#6E7BF2]" />
          </div>
          <ul className="student-list">
            {overview.actionItems.map(item => (
              <li key={item.title} className="student-list-row">
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
                <span className="role-pill role-pill-amber">{item.time}</span>
              </li>
            ))}
          </ul>
          <p className="demo-data-note mt-3 flex items-center gap-1.5">
            <CheckCircle2 size={13} /> {overview.notice}
          </p>
        </section>
      </div>
    </section>
  )
}
