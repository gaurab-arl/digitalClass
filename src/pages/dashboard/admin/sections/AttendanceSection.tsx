import { useState } from 'react'
import { INITIAL_ATTENDANCE } from '../../../../data/dashboardData'
import { DataTable, PageHeader, StatCard } from '../components'

export default function AttendanceSection() {
  const [deptFilter, setDeptFilter] = useState('ALL')
  const rows = INITIAL_ATTENDANCE.filter(r => deptFilter === 'ALL' || r.department === deptFilter)

  return (
    <section className="page-stack">
      <PageHeader title="Attendance" subtitle="Track department and class attendance rates and flag students below threshold." />
      <div className="metric-grid">
        <StatCard label="College average" value="89.4%" change="Fall semester 2026" />
        <StatCard label="Low-attendance alerts" value="14 students" change="Below 75% threshold" />
      </div>
      <div className="surface-card">
        <div className="admin-toolbar">
          <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)} aria-label="Filter department">
            <option value="ALL">All departments</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Civil Engineering">Civil Engineering</option>
          </select>
        </div>
        <DataTable
          rows={rows}
          getRowKey={row => row.id}
          columns={[
            { key: 'dept', header: 'Department', render: r => r.department },
            { key: 'section', header: 'Class / Section', render: r => r.classSection },
            { key: 'rate', header: 'Present', render: r => `${r.presentCount}/${r.totalCount} (${Math.round((r.presentCount / r.totalCount) * 100)}%)` },
            { key: 'alerts', header: 'Below 75%', render: r => r.lowAttendanceStudents.join(', ') || 'None' },
          ]}
        />
      </div>
    </section>
  )
}
