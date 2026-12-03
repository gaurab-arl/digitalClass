import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import {
  ADMIN_DEPARTMENT_DISTRIBUTION,
  ADMIN_METRICS,
  ROLE_OVERVIEWS,
} from '../../../../data/dashboardData'
import { StatCard } from '../components'

export default function OverviewSection() {
  const overview = ROLE_OVERVIEWS.admin

  return (
    <section className="page-stack">
      <header className="dc-hero-banner dc-hero-banner-dark">
        <div className="dc-hero-banner-copy">
          <span className="dc-hero-banner-eyebrow">
            <ShieldCheck size={13} /> Campus Command · {overview.period}
          </span>
          <h1>{overview.heading}</h1>
          <p>{overview.description}</p>
        </div>
        <div className="dc-hero-banner-actions">
          <Link to="/app/admin/users" className="light-button">
            Manage users <ArrowRight size={15} />
          </Link>
          <Link to="/app/admin/admissions" className="plain-button">
            Review admissions
          </Link>
        </div>
      </header>

      <div className="metric-grid">
        {ADMIN_METRICS.map(item => (
          <StatCard key={item.label} label={item.label} value={item.value} change={item.change} />
        ))}
      </div>

      <div className="dc-stream-grid">
        <section className="surface-card">
          <div className="dc-section-head">
            <div>
              <h3>Department-wise distribution</h3>
              <p>Active students, faculty, and enrollment share across departments</p>
            </div>
            <Link to="/app/admin/departments" className="plain-button">Departments</Link>
          </div>
          <div className="admin-table-wrap">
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
                    <td><span className="role-pill">{row.share}%</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="surface-card">
          <div className="dc-section-head">
            <div>
              <h3>{overview.actionTitle}</h3>
              <p>{overview.notice}</p>
            </div>
          </div>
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
        </section>
      </div>
    </section>
  )
}
