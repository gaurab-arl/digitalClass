import { useState } from 'react'
import { INITIAL_ADMISSIONS, type AdmissionRecord } from '../../../../data/dashboardData'
import { DataTable, PageHeader } from '../components'

export default function AdmissionsSection() {
  const [applications, setApplications] = useState<AdmissionRecord[]>(INITIAL_ADMISSIONS)

  function updateStatus(id: string, status: AdmissionRecord['status']) {
    setApplications(prev => prev.map(app => (app.id === id ? { ...app, status } : app)))
  }

  return (
    <section className="page-stack">
      <PageHeader title="Admissions" subtitle="Review applicant submissions, approve or reject candidates, and complete enrollment." />
      <div className="surface-card">
        <DataTable
          rows={applications}
          getRowKey={row => row.id}
          columns={[
            { key: 'id', header: 'Application ID', render: r => r.id },
            { key: 'applicant', header: 'Applicant', render: r => <><strong>{r.applicantName}</strong><div><small>{r.program} · {r.department}</small></div></> },
            { key: 'score', header: 'Entrance Score', render: r => r.entranceScore },
            { key: 'status', header: 'Status', render: r => r.status },
            {
              key: 'actions',
              header: 'Decision',
              render: r => (
                <div className="admin-row-actions">
                  <button type="button" className="plain-button" onClick={() => updateStatus(r.id, 'Approved')}>Approve</button>
                  <button type="button" className="plain-button" onClick={() => updateStatus(r.id, 'Enrolled')}>Enroll</button>
                  <button type="button" className="plain-button" onClick={() => updateStatus(r.id, 'Rejected')}>Reject</button>
                </div>
              ),
            },
          ]}
        />
      </div>
    </section>
  )
}
