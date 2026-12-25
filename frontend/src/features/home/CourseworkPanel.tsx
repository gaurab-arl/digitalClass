import { Link } from 'react-router-dom'
import { Badge, ButtonLink, Card, Empty, Load, Table } from '@/components/ui'
import { due } from '@/lib/format'
import { useAll } from '@/lib/query'
import type { TodoItem } from '@/types'

/** Everything not turned in, late work first. */
export default function CourseworkPanel({ studentId, readOnly }: { studentId: string; readOnly?: boolean }) {
  const query = useAll<TodoItem>(`/students/${studentId}/todo/`)
  const missing = query.items.filter(item => item.submission.status === 'missing'), open = query.items.filter(item => item.submission.status === 'assigned')
  const rows = [...missing, ...open]
  return (
    <Card title="Coursework to turn in" note={query.data ? String(rows.length) : undefined} flush action={<ButtonLink to="/app/to-do" variant="quiet">All coursework</ButtonLink>}>
      <Load query={query}>
        {() => rows.length === 0 ? <Empty title="Everything is turned in" /> : (
          <Table caption="Coursework to turn in" rows={rows.slice(0, 7)} rowKey={row => row.work.id} columns={[
            { header: 'Work', cell: row => <><Link to={`/app/classes/${row.work.classId}/work/${row.work.id}`} className="font-medium text-ink hover:underline">{row.work.title}</Link><span className="block text-sm text-muted">{row.work.className}</span></> },
            { header: 'Due', cell: row => row.submission.status === 'missing' ? <span className="font-medium text-bad">Late, {due(row.work.dueAt).replace('Due ', 'was due ')}</span> : due(row.work.dueAt).replace('Due ', '').replace(/^./, letter => letter.toUpperCase()) },
            { header: 'Points', align: 'right', wide: true, cell: row => row.work.points },
            ...(readOnly ? [] : [{ header: 'Action', align: 'right' as const, cell: (row: TodoItem) => <ButtonLink to={`/app/classes/${row.work.classId}/work/${row.work.id}`} variant="secondary" size="sm">{row.work.type === 'quiz' ? 'Take quiz' : 'Turn in'}</ButtonLink> }]),
            ...(readOnly ? [{ header: 'Type', wide: true, cell: (row: TodoItem) => <Badge>{row.work.type === 'quiz' ? 'Quiz' : 'Assignment'}</Badge> }] : []),
          ]} />
        )}
      </Load>
    </Card>
  )
}
