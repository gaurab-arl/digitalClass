import { useState } from 'react'
import { CheckCircle2, CreditCard, Download } from 'lucide-react'
import type { ChildProfile } from '../types/parent.types'
import { ParentPageHeader, ProgressBar, StatusPill } from '../components'

interface Props {
  childrenList: ChildProfile[]
  child: ChildProfile
  onSelectChild: (id: string) => void
}

export default function StudentDossierSection({ childrenList, child, onSelectChild }: Props) {
  const [feeSettledLocal, setFeeSettledLocal] = useState<Record<string, boolean>>({})
  const isPaid = child.feeDueAmount === 0 || Boolean(feeSettledLocal[child.studentId])
  const creditPercent = Math.round((child.creditsEarned / child.creditsTotal) * 100)

  function downloadDossierSummary() {
    const summary = {
      studentId: child.studentId,
      fullName: child.fullName,
      program: child.program,
      semester: child.semester,
      cgpa: child.cgpa,
      attendancePercent: child.attendancePercent,
      feeStatus: isPaid ? 'Settled' : `Due NPR ${child.feeDueAmount}`,
      exportedAt: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(summary, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${child.studentId}-academic-dossier.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-stack">
      <ParentPageHeader
        title="Student Overview & Dossier"
        subtitle="Complete enrollment record, degree credit completion, advisor details, and tuition ledger."
        childrenList={childrenList}
        selectedChildId={child.studentId}
        onSelectChild={onSelectChild}
        actions={
          <button type="button" className="p-btn p-btn-secondary" onClick={downloadDossierSummary}>
            <Download size={15} /> Export summary
          </button>
        }
      />

      <div className="p-two-col">
        <section className="p-card">
          <div className="p-card-head">
            <div>
              <h2>Enrollment & Degree Progress</h2>
              <p>{child.program} · {child.semester} ({child.section})</p>
            </div>
            <StatusPill label={child.standing} tone={child.standing === 'Good Standing' ? 'success' : 'warning'} />
          </div>

          <dl className="p-kv-grid">
            <div><dt>Full Name</dt><dd>{child.fullName}</dd></div>
            <div><dt>Registration ID</dt><dd>{child.studentId}</dd></div>
            <div><dt>Class Roll No.</dt><dd>{child.rollNumber}</dd></div>
            <div><dt>Cumulative GPA</dt><dd>{child.cgpa.toFixed(2)} / 4.00</dd></div>
            <div><dt>Current Term SGPA</dt><dd>{child.sgpaCurrent.toFixed(2)} / 4.00</dd></div>
            <div><dt>Faculty Advisor</dt><dd>{child.advisorName}</dd></div>
          </dl>

          <div className="p-subpanel">
            <div className="p-subpanel-head">
              <strong>Degree credit completion</strong>
              <span>{child.creditsEarned} of {child.creditsTotal} credits earned</span>
            </div>
            <ProgressBar value={creditPercent} dangerBelow={20} />
          </div>
        </section>

        <section className="p-card">
          <div className="p-card-head">
            <div>
              <h2>Tuition & Fee Ledger</h2>
              <p>Fall Semester 2026 installment status</p>
            </div>
            <StatusPill label={isPaid ? 'Paid' : 'Balance Due'} tone={isPaid ? 'success' : 'warning'} />
          </div>

          <div className="p-fee-box">
            <div>
              <small>Outstanding balance</small>
              <strong className="p-fee-amount">
                {isPaid ? 'NPR 0' : `NPR ${child.feeDueAmount.toLocaleString()}`}
              </strong>
              <p>{isPaid ? 'No pending dues for the current semester.' : `Please settle before ${child.feeDueDate} to avoid late fees.`}</p>
            </div>

            {isPaid ? (
              <div className="p-settled-note">
                <CheckCircle2 size={18} /> Verified settled
              </div>
            ) : (
              <button
                type="button"
                className="p-btn p-btn-primary"
                onClick={() => setFeeSettledLocal(prev => ({ ...prev, [child.studentId]: true }))}
              >
                <CreditCard size={15} /> Log payment receipt (Demo)
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
