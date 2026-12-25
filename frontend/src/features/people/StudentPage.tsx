import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { Avatar, Bar, Card, Empty, Figures, Load, Status, Table } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import { money } from '@/lib/format'
import { useAll, useGet } from '@/lib/query'
import type { AttendanceSummary, Result, Student, TodoItem } from '@/types'

const Detail = ({ term, children }: { term: string; children: ReactNode }) => <div><dt className="text-sm text-muted">{term}</dt><dd className="break-words text-ink">{children}</dd></div>

export default function StudentPage() {
  const { studentId } = useParams()
  const { user } = useAuth()
  const query = useGet<Student>(`/students/${studentId}/profile/`)
  const attendance = useGet<AttendanceSummary>(`/students/${studentId}/attendance/`)
  const results = useAll<Result>(`/students/${studentId}/results/`)
  const work = useAll<TodoItem>(`/students/${studentId}/todo/`)
  const missing = work.items.filter(item => item.submission.status === 'missing').length
  return (
    <Load query={query}>
      {student => (
        <>
          <Link to="/app/students" className="mb-4 inline-flex items-center gap-1 font-semibold text-accent hover:underline"><ChevronLeft size={18} /> Students</Link>
          <header className="mb-6 flex flex-wrap items-center gap-5">
            <Avatar name={student.fullName} size="lg" />
            <div className="mr-auto"><h1 className="text-2xl">{student.fullName}</h1><p>{student.rollNo}, {student.program}, semester {student.semester}, section {student.section}</p></div>
            <Status value={student.status} />
          </header>
          <div className="grid gap-5">
            <Figures items={[
              { label: 'Attendance', value: `${attendance.data?.overall ?? student.attendanceRate}%`, tone: student.attendanceRate < 75 ? 'bad' : undefined },
              { label: 'GPA', value: student.gpa.toFixed(2) },
              { label: 'Missing work', value: String(missing), tone: missing ? 'warn' : undefined },
              user!.role === 'admin' ? { label: 'Fees due', value: money(student.feeBalance) } : { label: 'Classes', value: String(attendance.data?.subjects.length ?? 0) },
            ]} />
            <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
              <Card title="Attendance by class">
                <Load query={attendance}>
                  {data => (
                    <ul className="grid gap-4">
                      {data.subjects.map(item => <li key={item.classId}><div className="mb-1.5 flex justify-between gap-3"><span className="font-semibold text-ink">{item.subject}</span><span>{item.rate}%</span></div><Bar value={item.rate} tone={item.rate < data.required ? 'bad' : 'accent'} label={item.subject} /></li>)}
                    </ul>
                  )}
                </Load>
              </Card>
              <Card title="Contact">
                <dl className="grid gap-3">
                  <Detail term="Email"><a href={`mailto:${student.email}`} className="font-semibold text-accent hover:underline">{student.email}</a></Detail>
                  <Detail term="Phone">{student.phone || 'Not recorded'}</Detail>
                  <Detail term="Parent or guardian">{student.guardianName || 'Not recorded'}{student.guardianPhone && `, ${student.guardianPhone}`}</Detail>
                </dl>
              </Card>
              <Card title="Results" flush className="lg:col-span-2">
                {results.items.length === 0 ? <Empty title="No published results" /> : (
                  <Table caption="Results" rows={results.items} rowKey={row => row.id} columns={[
                    { header: 'Subject', cell: row => <span className="font-semibold text-ink">{row.subject}</span> },
                    { header: 'Semester', align: 'right', cell: row => row.semester },
                    { header: 'Total', align: 'right', cell: row => row.internal + row.external },
                    { header: 'Grade', align: 'right', cell: row => row.grade },
                  ]} />
                )}
              </Card>
            </div>
          </div>
        </>
      )}
    </Load>
  )
}
