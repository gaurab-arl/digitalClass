import { Link } from 'react-router-dom'
import {
  ADMIN_DEPARTMENT_DISTRIBUTION,
  ADMIN_METRICS,
  ROLE_OVERVIEWS,
} from '../../../../data/dashboardData'
import { PageHeader, StatCard } from '../components'

export default function OverviewSection() {
  const overview = ROLE_OVERVIEWS.admin

  return (
    <section className="page-stack">
      <PageHeader
        title={overview.heading}
        subtitle={`${overview.description} (${overview.period})`}
      />

      <div className="metric-grid">
        {ADMIN_METRICS.map(item => (
          <StatCard key={item.label} label={item.label} value={item.value} change={item.change} />
        ))}
      </div>

      <div className="dashboard-panels">
        <section className="surface-card">
          <h3>Department-wise distribution</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Students</th>
                <th>Teachers</th>
                <th>Enrollment share</th>
              </tr>
            </thead>
            <tbody>
              {ADMIN_DEPARTMENT_DISTRIBUTION.map(row => (
                <tr key={row.department}>
                  <td><strong>{row.department}</strong></td>
                  <td>{row.students}</td>
                  <td>{row.teachers}</td>
                  <td>{row.share}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="surface-card">
          <h3>{overview.actionTitle}</h3>
          <ul className="admin-action-list">
            {overview.actionItems.map(item => (
              <li key={item.title} className="admin-action-row">
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
                {item.targetSection ? (
                  <Link to={`/app/admin/${item.targetSection}`} className="plain-button">Open</Link>
                ) : (
                  <small>{item.time}</small>
                )}
              </li>
            ))}
          </ul>
          <p className="demo-data-note">{overview.notice}</p>
        </section>

        <section className="surface-card">
          <h3>{overview.scheduleTitle}</h3>
          <ul className="admin-action-list">
            {overview.schedule.map(slot => (
              <li key={`${slot.time}-${slot.title}`} className="admin-action-row">
                <div>
                  <strong>{slot.time} · {slot.title}</strong>
                  <p>{slot.detail}</p>
                </div>
                <span>{slot.state}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  )
}
