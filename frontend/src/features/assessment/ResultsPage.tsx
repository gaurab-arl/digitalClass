import { Printer } from 'lucide-react'
import { Button, Card, Empty, Figures, Load, PageHeader, Table } from '@/components/ui'
import { useActiveStudent } from '@/features/auth/ActiveStudent'
import { useAuth } from '@/features/auth/AuthProvider'
import { firstName } from '@/lib/format'
import { useAll } from '@/lib/query'
import type { Result } from '@/types'

/** Grade points weighted by credits. */
function gpa(rows: Result[]) {
  const credits = rows.reduce((sum, row) => sum + row.credits, 0)
  return credits ? (rows.reduce((sum, row) => sum + row.gradePoint * row.credits, 0) / credits).toFixed(2) : '0.00'
}

export default function ResultsPage() {
  const { user } = useAuth()
  const { studentId, name } = useActiveStudent()
  const query = useAll<Result>(studentId && `/students/${studentId}/results/`)
  const semesters = [...new Set(query.items.map(item => item.semester))].sort((a, b) => b - a)
  const passed = query.items.filter(item => item.gradePoint > 0)
  return (
    <>
      <PageHeader title={user!.role === 'parent' ? `${firstName(name)}’s results` : 'Results'}>
        <Button variant="secondary" className="no-print" onClick={() => window.print()}><Printer size={17} /> Print</Button>
      </PageHeader>
      <Load query={query}>
        {() => semesters.length === 0 ? <Empty title="No results yet">Results appear here after the college publishes them.</Empty> : (
          <div className="grid gap-5">
            <Figures items={[
              { label: 'Overall GPA', value: gpa(query.items), note: 'Out of 4.0' },
              { label: 'Latest semester', value: gpa(query.items.filter(item => item.semester === semesters[0])), note: `Semester ${semesters[0]}` },
              { label: 'Credits earned', value: String(passed.reduce((sum, item) => sum + item.credits, 0)) },
              { label: 'Subjects to retake', value: String(query.items.length - passed.length) },
            ]} />
            {semesters.map(semester => {
              const rows = query.items.filter(item => item.semester === semester)
              return (
                <Card key={semester} title={`Semester ${semester}`} flush action={<span>GPA <b className="text-lg text-ink">{gpa(rows)}</b></span>}>
                  <Table caption={`Semester ${semester} results`} rows={rows} rowKey={row => row.id} columns={[
                    { header: 'Subject', cell: row => <><span className="block font-semibold text-ink">{row.subject}</span><span className="text-sm text-muted">{row.subjectCode}, {row.credits} credits</span></> },
                    { header: 'Internal', align: 'right', wide: true, cell: row => row.internal },
                    { header: 'Final', align: 'right', wide: true, cell: row => row.external },
                    { header: 'Total', align: 'right', cell: row => row.internal + row.external },
                    { header: 'Grade', align: 'right', cell: row => <span className="text-lg font-semibold text-ink">{row.grade}</span> },
                  ]} />
                </Card>
              )
            })}
          </div>
        )}
      </Load>
    </>
  )
}
