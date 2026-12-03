import { useState } from 'react'
import { INITIAL_ATTENDANCE_LOGS, INITIAL_LEAVE_REQUESTS } from '../data/parentMockData'
import type { ChildProfile, LeaveRequestRecord } from '../types/parent.types'
import { ParentPageHeader, ProgressBar, StatusPill } from '../components'

interface Props {
  childrenList: ChildProfile[]
  child: ChildProfile
  onSelectChild: (id: string) => void
}

export default function ChildAttendanceSection({ childrenList, child, onSelectChild }: Props) {
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'Present' | 'Absent' | 'Late'>('ALL')
  const [leaves, setLeaves] = useState<LeaveRequestRecord[]>(INITIAL_LEAVE_REQUESTS)
  const [fromDate, setFromDate] = useState('2026-12-07')
  const [toDate, setToDate] = useState('2026-12-07')
  const [reasonCategory, setReasonCategory] = useState<LeaveRequestRecord['reasonCategory']>('Medical')
  const [details, setDetails] = useState('')

  const logs = INITIAL_ATTENDANCE_LOGS.filter(
    l => l.studentId === child.studentId && (statusFilter === 'ALL' || l.status === statusFilter)
  )
  const childLeaves = leaves.filter(lv => lv.studentId === child.studentId)

  function submitLeave(e: React.FormEvent) {
    e.preventDefault()
    if (!details.trim()) return
    setLeaves(prev => [
      {
        id: `LV-${Date.now()}`,
        studentId: child.studentId,
        fromDate,
        toDate,
        reasonCategory,
        details: details.trim(),
        submittedAt: 'Just now',
        status: 'Submitted',
      },
      ...prev,
    ])
    setDetails('')
  }

  return (
    <div className="p-stack">
      <ParentPageHeader
        title="Attendance & Leave Notes"
        subtitle="Review daily lecture attendance logs and submit guardian leave explanations for absences."
        childrenList={childrenList}
        selectedChildId={child.studentId}
        onSelectChild={onSelectChild}
      />

      <div className="p-card">
        <div className="p-card-head">
          <div>
            <h2>Overall Semester Attendance · {child.fullName}</h2>
            <p>Minimum 75% attendance is required for board examination eligibility</p>
          </div>
          <StatusPill
            label={child.attendancePercent >= 75 ? 'Eligible (≥75%)' : 'Below Threshold'}
            tone={child.attendancePercent >= 75 ? 'success' : 'danger'}
          />
        </div>
        <ProgressBar value={child.attendancePercent} />
      </div>

      <div className="p-two-col">
        <section className="p-card">
          <div className="p-card-head">
            <div>
              <h2>Daily Class Attendance Log</h2>
              <p>Filter by present, absent, or late sessions</p>
            </div>
            <select
              className="p-select-sm"
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value as typeof statusFilter)}
              aria-label="Filter attendance status"
            >
              <option value="ALL">All statuses</option>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Late">Late</option>
            </select>
          </div>

          <div className="p-table-wrap">
            <table className="p-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Subject</th>
                  <th>Status</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {logs.map(log => (
                  <tr key={log.id}>
                    <td>{log.date}</td>
                    <td><strong>{log.subjectCode}</strong> · {log.subjectName}</td>
                    <td>
                      <StatusPill
                        label={log.status}
                        tone={log.status === 'Present' ? 'success' : log.status === 'Absent' ? 'danger' : 'warning'}
                      />
                    </td>
                    <td><small>{log.remarks || '—'}</small></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="p-card">
          <h2>Submit Guardian Absence / Leave Note</h2>
          <p className="p-muted">Notify the department advisor when your child has a medical or family absence.</p>

          <form className="p-form-stack" onSubmit={submitLeave}>
            <div className="p-form-grid">
              <label>
                From date
                <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} required />
              </label>
              <label>
                To date
                <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} required />
              </label>
              <label>
                Reason
                <select value={reasonCategory} onChange={e => setReasonCategory(e.target.value as LeaveRequestRecord['reasonCategory'])}>
                  <option value="Medical">Medical</option>
                  <option value="Family Event">Family Event</option>
                  <option value="Travel">Travel</option>
                  <option value="Other">Other</option>
                </select>
              </label>
            </div>

            <label>
              Explanation for class advisor
              <textarea
                rows={2}
                value={details}
                onChange={e => setDetails(e.target.value)}
                placeholder="Provide brief context for the absence…"
                required
              />
            </label>

            <button type="submit" className="p-btn p-btn-primary">Submit guardian note</button>
          </form>

          {childLeaves.length > 0 && (
            <div className="p-subpanel">
              <h3>Submitted leave notes</h3>
              <ul className="p-list">
                {childLeaves.map(lv => (
                  <li key={lv.id} className="p-list-item">
                    <div>
                      <strong>{lv.reasonCategory} · {lv.fromDate} to {lv.toDate}</strong>
                      <p>{lv.details}</p>
                    </div>
                    <StatusPill label={lv.status} tone="info" />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
