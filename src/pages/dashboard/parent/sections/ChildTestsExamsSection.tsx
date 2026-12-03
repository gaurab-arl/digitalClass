import { CHILD_TESTS, EXAM_TIMETABLE } from '../data/parentMockData'
import type { ChildProfile } from '../types/parent.types'
import { ParentPageHeader, StatusPill } from '../components'

interface Props {
  mode: 'tests' | 'examinations'
  childrenList: ChildProfile[]
  child: ChildProfile
  onSelectChild: (id: string) => void
}

export default function ChildTestsExamsSection({ mode, childrenList, child, onSelectChild }: Props) {
  if (mode === 'tests') {
    const tests = CHILD_TESTS.filter(t => t.studentId === child.studentId)
    return (
      <div className="p-stack">
        <ParentPageHeader
          title="Internal Class Tests & Benchmark Comparison"
          subtitle="Compare your child’s test scores against the class average to spot subjects needing support."
          childrenList={childrenList}
          selectedChildId={child.studentId}
          onSelectChild={onSelectChild}
        />

        <div className="p-card">
          <div className="p-table-wrap">
            <table className="p-table">
              <thead>
                <tr>
                  <th>Subject & Test</th>
                  <th>Date</th>
                  <th>Student Score</th>
                  <th>Class Average</th>
                  <th>Standing</th>
                </tr>
              </thead>
              <tbody>
                {tests.map(t => {
                  const aboveAvg = t.marksObtained !== null && t.classAverage !== null && t.marksObtained >= t.classAverage
                  return (
                    <tr key={t.id}>
                      <td>
                        <strong>{t.testTitle}</strong>
                        <div><small>{t.subjectCode} · {t.subjectName}</small></div>
                      </td>
                      <td>{t.date}</td>
                      <td>{t.marksObtained !== null ? <strong>{t.marksObtained} / {t.maxMarks}</strong> : 'Scheduled'}</td>
                      <td>{t.classAverage !== null ? `${t.classAverage} / ${t.maxMarks}` : '—'}</td>
                      <td>
                        {t.status === 'Upcoming' ? (
                          <StatusPill label="Upcoming" tone="info" />
                        ) : (
                          <StatusPill
                            label={aboveAvg ? 'Above Class Avg' : 'Below Class Avg'}
                            tone={aboveAvg ? 'success' : 'warning'}
                          />
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    )
  }

  const exams = EXAM_TIMETABLE.filter(e => e.studentId === child.studentId)

  return (
    <div className="p-stack">
      <ParentPageHeader
        title="Board Examination Timetable & Hall Admit Details"
        subtitle="Verify exam dates, shift timings, seating assignments, and admit card eligibility."
        childrenList={childrenList}
        selectedChildId={child.studentId}
        onSelectChild={onSelectChild}
      />

      <div className="p-card">
        <div className="p-table-wrap">
          <table className="p-table">
            <thead>
              <tr>
                <th>Date & Shift</th>
                <th>Subject</th>
                <th>Hall & Seat</th>
                <th>Admit Eligibility</th>
              </tr>
            </thead>
            <tbody>
              {exams.map(ex => (
                <tr key={ex.id}>
                  <td>
                    <strong>{ex.examDate}</strong>
                    <div><small>{ex.shiftTime}</small></div>
                  </td>
                  <td>
                    <strong>{ex.subjectName}</strong>
                    <div><small>{ex.subjectCode} · {ex.examCycle}</small></div>
                  </td>
                  <td>{ex.hallRoom} · Seat <strong>{ex.seatNumber}</strong></td>
                  <td>
                    <StatusPill
                      label={ex.eligibility}
                      tone={ex.eligibility === 'Eligible' ? 'success' : 'danger'}
                    />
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
