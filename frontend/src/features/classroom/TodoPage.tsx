import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Empty, Load, PageHeader, Status, Tabs } from '@/components/ui'
import { useActiveStudent } from '@/features/auth/ActiveStudent'
import { useAuth } from '@/features/auth/AuthProvider'
import { due, firstName } from '@/lib/format'
import { useAll } from '@/lib/query'
import type { TodoItem } from '@/types'
import { workIcon } from './ClassworkTab'

type View = 'assigned' | 'missing' | 'done'
const viewOf = ({ submission }: TodoItem): View => (submission.status === 'assigned' ? 'assigned' : submission.status === 'missing' ? 'missing' : 'done')

export function WorkRow({ item }: { item: TodoItem }) {
  const Icon = workIcon[item.work.type]
  const { score, points, status } = item.submission
  return (
    <Link to={`/app/classes/${item.work.classId}/work/${item.work.id}`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-sunk">
      <Icon size={18} className="shrink-0 text-muted" />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold text-ink">{item.work.title}</span>
        <span className="block truncate text-sm text-muted">{item.work.className}. {due(item.work.dueAt)}</span>
      </span>
      {score !== null ? <span className="text-lg font-semibold text-ink">{score}<span className="text-sm text-muted"> of {points}</span></span> : <Status value={status} />}
    </Link>
  )
}

export default function TodoPage() {
  const { user } = useAuth()
  const { studentId, name } = useActiveStudent()
  const [view, setView] = useState<View>('assigned')
  const query = useAll<TodoItem>(studentId && `/students/${studentId}/todo/`)
  const shown = query.items.filter(item => viewOf(item) === view)
  if (view === 'done') shown.reverse()
  const count = (value: View) => query.items.filter(item => viewOf(item) === value).length
  return (
    <>
      <PageHeader title={user!.role === 'parent' ? `${firstName(name)}’s coursework` : 'Coursework'} description="Assignments and quizzes from every class." />
      <Tabs label="Filter coursework" value={view} onChange={setView} items={[{ value: 'assigned', label: 'To do', count: count('assigned') }, { value: 'missing', label: 'Missing', count: count('missing') }, { value: 'done', label: 'Done', count: count('done') }]} />
      <Load query={query}>
        {() => shown.length === 0
          ? <Empty title={{ assigned: 'Nothing left to do', missing: 'Nothing is missing', done: 'Nothing turned in yet' }[view]} />
          : <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">{shown.map(item => <li key={item.work.id}><WorkRow item={item} /></li>)}</ul>}
      </Load>
    </>
  )
}
