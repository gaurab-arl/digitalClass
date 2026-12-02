import { useState } from 'react'
import { INITIAL_FEES, type FeeRecord } from '../../../../data/dashboardData'
import { DataTable, PageHeader, StatCard } from '../components'

export default function FinanceSection() {
  const [fees, setFees] = useState<FeeRecord[]>(INITIAL_FEES)

  function markPaid(id: string) {
    setFees(prev =>
      prev.map(f =>
        f.id === id ? { ...f, paidAmount: f.totalFee - f.scholarshipDiscount, status: 'Paid' } : f
      )
    )
  }

  return (
    <section className="page-stack">
      <PageHeader title="Finance & Fees" subtitle="Monitor student tuition balances, scholarship discounts, and payment status." />
      <div className="metric-grid">
        <StatCard label="Collection progress" value="81%" change="Fall semester 2026" />
        <StatCard label="Open student accounts" value={fees.filter(f => f.status !== 'Paid').length} change="Pending settlement" />
      </div>
      <div className="surface-card">
        <DataTable
          rows={fees}
          getRowKey={row => row.id}
          columns={[
            { key: 'student', header: 'Student', render: r => <><strong>{r.studentName}</strong><div><small>{r.studentId} · {r.department}</small></div></> },
            { key: 'fee', header: 'Net Payable', render: r => `NPR ${(r.totalFee - r.scholarshipDiscount).toLocaleString()}` },
            { key: 'paid', header: 'Paid', render: r => `NPR ${r.paidAmount.toLocaleString()}` },
            { key: 'status', header: 'Status', render: r => r.status },
            {
              key: 'actions',
              header: 'Actions',
              render: r =>
                r.status !== 'Paid' ? (
                  <button type="button" className="plain-button" onClick={() => markPaid(r.id)}>Record full payment</button>
                ) : (
                  <span>Settled</span>
                ),
            },
          ]}
        />
      </div>
    </section>
  )
}
