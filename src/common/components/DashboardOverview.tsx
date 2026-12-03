import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { demoProfileNames, roleOptions } from '../../data/platform'
import type { RoleId } from '../../data/platform'
import { dashboardImages } from '../../pages/dashboard/common/dashboardImages'
import type { DashboardData } from '../../pages/dashboard/common/types'

function ProgressChart({ values }: { values: number[] }) {
  const width = 620
  const height = 172
  const points = values.map((value, index) => {
    const x = 12 + (index * (width - 24)) / (values.length - 1)
    const y = height - 12 - value * 1.28
    return `${x},${y}`
  }).join(' ')
  const area = `${points} ${width - 12},${height - 10} 12,${height - 10}`

  return (
    <svg className="progress-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Progress chart trending upward over twelve weeks">
      {[30, 70, 110, 150].map(y => <line key={y} x1="8" y1={y} x2={width - 8} y2={y} className="chart-grid-line" />)}
      <polygon points={area} className="chart-area" />
      <polyline points={points} className="chart-line" />
      {values.map((value, index) => {
        const x = 12 + (index * (width - 24)) / (values.length - 1)
        const y = height - 12 - value * 1.28
        return <circle key={`${value}-${index}`} cx={x} cy={y} r={index === values.length - 1 ? 4 : 2.5} className="chart-point" />
      })}
    </svg>
  )
}

export default function DashboardOverview({ role, data }: { role: RoleId; data: DashboardData }) {
  const person = roleOptions.find(option => option.id === role)?.label ?? 'Student'
  const firstName = (localStorage.getItem('digitalclass-name') || demoProfileNames[role]).split(' ')[0]
  const heading = role === 'student' || role === 'teacher' ? `Good morning, ${firstName}` : data.heading
  const assignmentsLink = `/app/${role}/assignments`
  const aiTool = role === 'student' ? 'assistant'
    : role === 'teacher' ? 'tools'
      : role === 'parent' ? 'summary'
        : role === 'hod' ? 'performance' : 'management'
  const calendarLink = `/app/${role}/${role === 'parent' ? 'examinations' : 'routine'}`

  return (
    <div className="page-stack dashboard-page">
      <header className="dashboard-hero">
        <div className="dashboard-hero-copy">
          <div className="breadcrumb"><span>{person} workspace</span><span>/</span><span>{data.period}</span></div>
          <span className="page-eyebrow">{data.eyebrow}</span>
          <h1>{heading}</h1>
          <p>{data.description}</p>
          <div className="hero-cta-row">
            <Link to={assignmentsLink} className="primary-button">View what’s next <ArrowRight size={16} /></Link>
            <Link to={`/app/${role}/ai/${aiTool}`} className="plain-button"><Sparkles size={16} /> Learning tools</Link>
          </div>
        </div>
        <img className="dashboard-hero-image" src={data.image} alt="Students learning together in a classroom" />
        <div className="hero-image-shade" />
        <div className="hero-image-caption"><span className="caption-indicator" /> DIGITALCLASS · {role === 'admin' ? 'SCHOOL OPERATIONS' : 'LEARNING IN MOTION'}</div>
      </header>

      <section className="metric-grid" aria-label="Key figures">
        {data.metrics.map(({ label, value, change, icon: Icon, tone }) => (
          <article className="metric-card" key={label}>
            <div className={`metric-icon metric-icon-${tone}`}><Icon size={18} strokeWidth={1.8} /></div>
            <div className="metric-label">{label}</div>
            <strong className="metric-value">{value}</strong>
            <small>{change}</small>
          </article>
        ))}
      </section>

      <div className="dashboard-panels">
        <section className="surface-card progress-overview">
          <div className="card-heading">
            <div><span className="section-kicker">ACADEMIC SNAPSHOT</span><h2>{data.chartTitle}</h2><p>{data.chartLabel}</p></div>
            <Link to={`/app/${role}/results`} className="card-action">View report <ArrowUpRight size={14} /></Link>
          </div>
          <div className="chart-summary"><strong>{role === 'admin' ? '2,480' : role === 'hod' ? '84.2%' : '84.6%'}</strong><span className="chart-positive"><ArrowUpRight size={13} /> 8.4% this term</span><span className="chart-period">Last 12 weeks</span></div>
          <ProgressChart values={data.chartValues} />
          <div className="chart-axis"><span>Week 1</span><span>Week 4</span><span>Week 8</span><span>Week 12</span></div>
        </section>

        <section className="surface-card schedule-overview">
          <div className="card-heading"><div><span className="section-kicker">ON YOUR CALENDAR</span><h2>{data.scheduleTitle}</h2></div><Link to={calendarLink} className="icon-link" aria-label="View complete schedule"><ArrowUpRight size={16} /></Link></div>
          <div className="schedule-items">
            {data.schedule.map((event, index) => (
              <article className="schedule-item" key={`${event.time}-${event.title}`}>
                <time>{event.time}</time><span className={`timeline-dot ${index === 0 ? 'timeline-dot-current' : ''}`} />
                <div className="schedule-event-copy"><strong>{event.title}</strong><span>{event.detail}</span></div>
                <span className={`event-state ${index === 0 ? 'event-state-active' : ''}`}>{event.state}</span>
              </article>
            ))}
          </div>
          <Link className="list-footer-link" to={calendarLink}>Open calendar <ArrowRight size={14} /></Link>
        </section>

        <section className="surface-card attention-overview">
          <div className="card-heading"><div><span className="section-kicker">A FEW THINGS TO PICK UP</span><h2>{data.actionTitle}</h2></div><Link to={assignmentsLink} className="card-action">See all <ArrowRight size={14} /></Link></div>
          <div className="attention-items">
            {data.actionItems.map(({ title, detail, time, icon: Icon }, index) => (
              <Link className="attention-item" to={role === 'parent' ? `/app/${role}/notifications` : assignmentsLink} key={title}>
                <span className={`attention-icon attention-icon-${index}`}><Icon size={16} /></span>
                <span className="attention-copy"><strong>{title}</strong><small>{detail}</small></span><span className="attention-date">{time}</span><ArrowRight className="attention-arrow" size={14} />
              </Link>
            ))}
          </div>
        </section>

        <aside className="study-feature-card">
          <img src={dashboardImages.group} alt="A small student group studying together" />
          <div className="study-feature-tint" />
          <span className="study-feature-label"><Sparkles size={14} /> PERSONALIZED STUDY SUPPORT</span>
          <div><h2>Make your next<br />study session count.</h2><p>{data.notice}</p></div>
          <Link to={`/app/${role}/ai/${role === 'student' ? 'planner' : aiTool}`}>Explore study support <ArrowRight size={15} /></Link>
        </aside>
      </div>
      <p className="demo-data-note">Sample workspace · All records shown are demonstration data.</p>
    </div>
  )
}
