import { useState } from 'react'
import { INITIAL_EXAMS, type ExamRecord } from '../../../../data/dashboardData'
import { DataTable, PageHeader } from '../components'

export default function ExaminationsSection() {
  const [exams, setExams] = useState<ExamRecord[]>(INITIAL_EXAMS)

  function publishResult(id: string) {
    setExams(prev => prev.map(ex => (ex.id === id ? { ...ex, status: 'Published' } : ex)))
  }

  return (
    <section className="page-stack">
      <PageHeader title="Examinations & Results" subtitle="Manage examination schedules, pass thresholds, and result publication." />
      <div className="surface-card">
        <DataTable
          rows={exams}
          getRowKey={row => row.id}
          columns={[
            { key: 'exam', header: 'Examination', render: r => <><strong>{r.examName}</strong><div><small>{r.subject} · {r.department}</small></div></> },
            { key: 'date', header: 'Date', render: r => r.date },
            { key: 'marks', header: 'Max / Pass', render: r => `${r.maxMarks} / ${r.passMarks}` },
            { key: 'status', header: 'Status', render: r => r.status },
            {
              key: 'actions',
              header: 'Actions',
              render: r =>
                r.status !== 'Published' ? (
                  <button type="button" className="plain-button" onClick={() => publishResult(r.id)}>Publish results</button>
                ) : (
                  <span>Published</span>
                ),
            },
          ]}
        />
      </div>
    </section>
  )
}
