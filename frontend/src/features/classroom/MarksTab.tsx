import { Link } from 'react-router-dom'
import { Download } from 'lucide-react'
import { Button, Card, Empty, Load } from '@/components/ui'
import { downloadCsv } from '@/lib/format'
import { useGet } from '@/lib/query'
import type { MarkSheet } from '@/types'
import type { ClassTabProps } from './ClassPage'

export default function MarksTab({ room }: ClassTabProps) {
  const query = useGet<MarkSheet>(`/classes/${room.id}/marks/`)
  return (
    <Load query={query}>
      {({ work, rows }) => {
        if (work.length === 0) return <Empty title="No marks yet">Marks appear here once you assign work and return it.</Empty>
        const average = (scores: Record<string, number | null>) => {
          const graded = work.filter(item => scores[item.id] !== null)
          const total = graded.reduce((sum, item) => sum + (item.points ?? 0), 0)
          return total ? Math.round((100 * graded.reduce((sum, item) => sum + scores[item.id]!, 0)) / total) : null
        }
        const exportMarks = () => downloadCsv(`${room.id}-marks.csv`, [['Student', ...work.map(item => `${item.title} (${item.points})`), 'Average %'], ...rows.map(row => [row.studentName, ...work.map(item => row.scores[item.id] ?? ''), average(row.scores) ?? ''])])
        return (
          <Card title="Marks" flush action={<Button variant="secondary" size="sm" onClick={exportMarks}><Download size={16} /> Export CSV</Button>}>
            <div className="thin-scroll overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <caption className="sr-only">Marks for each student and piece of work</caption>
                <thead>
                  <tr className="border-b border-line align-bottom text-sm">
                    <th scope="col" className="sticky left-0 bg-surface px-4 py-3 text-left font-semibold text-muted">Student</th>
                    {work.map(item => <th key={item.id} scope="col" className="min-w-32 px-3 py-3 text-right font-semibold"><Link to={`/app/classes/${room.id}/work/${item.id}`} className="text-ink hover:underline">{item.title}</Link><span className="block font-normal text-muted">out of {item.points}</span></th>)}
                    <th scope="col" className="px-4 py-3 text-right font-semibold text-muted">Average</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(row => {
                    const mean = average(row.scores)
                    return (
                      <tr key={row.studentId} className="border-b border-line last:border-0">
                        <th scope="row" className="sticky left-0 bg-surface px-4 py-3 text-left font-semibold whitespace-nowrap text-ink">{row.studentName}</th>
                        {work.map(item => <td key={item.id} className="px-3 py-3 text-right tabular-nums">{row.scores[item.id] ?? <span className="text-muted" aria-label="Not graded">–</span>}</td>)}
                        <td className="px-4 py-3 text-right font-semibold text-ink tabular-nums">{mean === null ? '' : `${mean}%`}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        )
      }}
    </Load>
  )
}
