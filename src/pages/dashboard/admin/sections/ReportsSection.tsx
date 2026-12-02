import { useState } from 'react'
import { INITIAL_REPORTS, type ReportItem } from '../../../../data/dashboardData'
import { DataTable, PageHeader } from '../components'

export default function ReportsSection() {
  const [category, setCategory] = useState('ALL')
  const filtered = INITIAL_REPORTS.filter(r => category === 'ALL' || r.category === category)

  function downloadJson(report: ReportItem) {
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${report.id.toLowerCase()}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="page-stack">
      <PageHeader title="Reports" subtitle="Inspect and export summary reports across students, attendance, academics, and finance." />
      <div className="surface-card">
        <div className="admin-toolbar">
          <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Report category">
            <option value="ALL">All categories</option>
            <option value="Students">Students</option>
            <option value="Teachers">Teachers</option>
            <option value="Attendance">Attendance</option>
            <option value="Academics">Academics</option>
            <option value="Finance">Finance</option>
          </select>
        </div>
        <DataTable
          rows={filtered}
          getRowKey={row => row.id}
          columns={[
            { key: 'name', header: 'Report', render: r => <><strong>{r.name}</strong><div><small>{r.summary}</small></div></> },
            { key: 'category', header: 'Category', render: r => r.category },
            { key: 'generated', header: 'Generated', render: r => r.generatedAt },
            {
              key: 'export',
              header: 'Export',
              render: r => <button type="button" className="plain-button" onClick={() => downloadJson(r)}>Export JSON</button>,
            },
          ]}
        />
      </div>
    </section>
  )
}
