import { INITIAL_ATTENDANCE, INITIAL_EXAMS } from '../../../../data/dashboardData'
import { StudentSectionHeader, StudentStatCard } from '../components'

export type RecordViewKind = 'results' | 'attendance' | 'examinations'

const SAMPLE_RESULTS = [
  { id: 'RES-1', subject: 'Data Structures and Algorithms', assessment: 'Mid-Term Examination', score: '42 / 50', status: 'Published' },
  { id: 'RES-2', subject: 'Artificial Intelligence', assessment: 'Unit Assessment II', score: '38 / 45', status: 'Published' },
]

export default function ResultsAttendanceExamsSection({ kind }: { kind: RecordViewKind }) {
  if (kind === 'attendance') {
    return (
      <section className="page-stack">
        <StudentSectionHeader
          title="Attendance"
          subtitle="Track your class attendance across subjects and verify standing against the 75% requirement."
        />
        <div className="metric-grid">
          <StudentStatCard label="Overall attendance" value="91%" meta="Eligible for exams" />
          <StudentStatCard label="Minimum required" value="75%" meta="College policy" />
        </div>
        <div className="surface-card student-table-wrap">
          <table className="student-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Class / Section</th>
                <th>Date</th>
                <th>Session ratio</th>
              </tr>
            </thead>
            <tbody>
              {INITIAL_ATTENDANCE.map(rec => (
                <tr key={rec.id}>
                  <td>{rec.department}</td>
                  <td><strong>{rec.classSection}</strong></td>
                  <td>{rec.date}</td>
                  <td>{rec.presentCount}/{rec.totalCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    )
  }

  if (kind === 'examinations') {
    return (
      <section className="page-stack">
        <StudentSectionHeader
          title="Examinations"
          subtitle="Check scheduled examinations, maximum marks, and pass requirements."
        />
        <div className="surface-card student-table-wrap">
          <table className="student-table">
            <thead>
              <tr>
                <th>Examination</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Max / Pass</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {INITIAL_EXAMS.map(ex => (
                <tr key={ex.id}>
                  <td><strong>{ex.examName}</strong></td>
                  <td>{ex.subject}</td>
                  <td>{ex.date}</td>
                  <td>{ex.maxMarks} / {ex.passMarks}</td>
                  <td>{ex.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    )
  }

  return (
    <section className="page-stack">
      <StudentSectionHeader
        title="Results"
        subtitle="Review published assessment scores and academic performance."
      />
      <div className="surface-card student-table-wrap">
        <table className="student-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Assessment</th>
              <th>Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_RESULTS.map(r => (
              <tr key={r.id}>
                <td><strong>{r.subject}</strong></td>
                <td>{r.assessment}</td>
                <td>{r.score}</td>
                <td>{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
