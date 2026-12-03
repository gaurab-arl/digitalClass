import { useState } from 'react'
import { Download } from 'lucide-react'
import { SEMESTER_RESULTS } from '../data/parentMockData'
import type { ChildProfile } from '../types/parent.types'
import { ParentPageHeader, StatusPill } from '../components'

interface Props {
  childrenList: ChildProfile[]
  child: ChildProfile
  onSelectChild: (id: string) => void
}

export default function ChildResultsSection({ childrenList, child, onSelectChild }: Props) {
  const allRows = SEMESTER_RESULTS.filter(r => r.studentId === child.studentId)
  const semesters = [...new Set(allRows.map(r => r.semester))]
  const [selectedSem, setSelectedSem] = useState<string>('ALL')
  const rows = allRows.filter(r => selectedSem === 'ALL' || r.semester === selectedSem)

  function exportTranscriptCsv() {
    const header = 'Semester,Code,Subject,Credits,Internal,External,Total,Grade,GradePoint'
    const lines = rows.map(r =>
      `"${r.semester}","${r.subjectCode}","${r.subjectName}",${r.credits},${r.internalScore},${r.externalScore},${r.totalScore},"${r.grade}",${r.gradePoint}`
    )
    const blob = new Blob([[header, ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${child.studentId}-grade-sheet.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-stack">
      <ParentPageHeader
        title="Published Transcripts & Semester Results"
        subtitle="Inspect subject-wise internal/external marks, letter grades, and download CSV grade sheets."
        childrenList={childrenList}
        selectedChildId={child.studentId}
        onSelectChild={onSelectChild}
        actions={
          <div className="p-header-btn-group">
            <select
              className="p-select-sm"
              value={selectedSem}
              onChange={e => setSelectedSem(e.target.value)}
              aria-label="Filter semester"
            >
              <option value="ALL">All published semesters</option>
              {semesters.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button type="button" className="p-btn p-btn-secondary" onClick={exportTranscriptCsv}>
              <Download size={15} /> Download CSV
            </button>
          </div>
        }
      />

      <div className="p-card">
        <div className="p-table-wrap">
          <table className="p-table">
            <thead>
              <tr>
                <th>Semester</th>
                <th>Subject</th>
                <th>Credits</th>
                <th>Internal (25)</th>
                <th>External (75)</th>
                <th>Total</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id}>
                  <td>{r.semester}</td>
                  <td><strong>{r.subjectCode}</strong> · {r.subjectName}</td>
                  <td>{r.credits}</td>
                  <td>{r.internalScore}</td>
                  <td>{r.externalScore}</td>
                  <td><strong>{r.totalScore}</strong></td>
                  <td><StatusPill label={`${r.grade} (${r.gradePoint.toFixed(1)})`} tone="success" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
