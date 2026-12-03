import { useState } from 'react'
import { Check } from 'lucide-react'
import { INITIAL_ASSIGNMENTS } from '../data/parentMockData'
import type { ChildAssignmentItem, ChildProfile } from '../types/parent.types'
import { ParentPageHeader, StatusPill } from '../components'

interface Props {
  childrenList: ChildProfile[]
  child: ChildProfile
  onSelectChild: (id: string) => void
}

export default function ChildAssignmentsSection({ childrenList, child, onSelectChild }: Props) {
  const [assignments, setAssignments] = useState<ChildAssignmentItem[]>(INITIAL_ASSIGNMENTS)
  const [stateFilter, setStateFilter] = useState<'ALL' | ChildAssignmentItem['submissionState']>('ALL')

  const list = assignments.filter(
    a => a.studentId === child.studentId && (stateFilter === 'ALL' || a.submissionState === stateFilter)
  )

  function acknowledgeItem(id: string) {
    setAssignments(prev => prev.map(a => (a.id === id ? { ...a, parentAcknowledged: true } : a)))
  }

  return (
    <div className="p-stack">
      <ParentPageHeader
        title="Coursework & Assignment Monitoring"
        subtitle="Check submission status, due dates, faculty grading feedback, and sign off on reviewed work."
        childrenList={childrenList}
        selectedChildId={child.studentId}
        onSelectChild={onSelectChild}
        actions={
          <select
            className="p-select-sm"
            value={stateFilter}
            onChange={e => setStateFilter(e.target.value as typeof stateFilter)}
            aria-label="Filter coursework"
          >
            <option value="ALL">All coursework</option>
            <option value="Pending">Pending</option>
            <option value="Late">Late</option>
            <option value="Graded">Graded</option>
          </select>
        }
      />

      <div className="p-card">
        <div className="p-table-wrap">
          <table className="p-table">
            <thead>
              <tr>
                <th>Subject & Assignment</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Score & Faculty Feedback</th>
                <th>Guardian Sign-off</th>
              </tr>
            </thead>
            <tbody>
              {list.map(item => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.title}</strong>
                    <div><small>{item.subjectCode} · {item.subjectName}</small></div>
                  </td>
                  <td>{item.dueDate}</td>
                  <td>
                    <StatusPill
                      label={item.submissionState}
                      tone={
                        item.submissionState === 'Graded'
                          ? 'success'
                          : item.submissionState === 'Late'
                            ? 'danger'
                            : 'warning'
                      }
                    />
                  </td>
                  <td>
                    {item.score ? <strong>{item.score}</strong> : <small>Awaiting submission</small>}
                    {item.teacherFeedback && <div><small>{item.teacherFeedback}</small></div>}
                  </td>
                  <td>
                    {item.parentAcknowledged ? (
                      <span className="p-ack-done"><Check size={14} /> Acknowledged</span>
                    ) : (
                      <button type="button" className="p-btn p-btn-secondary" onClick={() => acknowledgeItem(item.id)}>
                        Acknowledge
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
