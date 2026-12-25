import { Link } from 'react-router-dom'
import { Empty, Load, PageHeader } from '@/components/ui'
import { agoInline, plural } from '@/lib/format'
import { useAll } from '@/lib/query'
import type { Submission } from '@/types'

/** One row per piece of work, oldest submission first, so nothing waits too long. */
export function useToGrade() {
  const query = useAll<Submission>('/submissions/', { status: 'turned_in' })
  const groups = new Map<string, { item: Submission; count: number }>()
  for (const item of query.items) {
    const group = groups.get(item.classworkId)
    if (group) group.count++
    else groups.set(item.classworkId, { item, count: 1 })
  }
  return { query, groups: [...groups.values()], total: query.items.length }
}

export function ToGradeList({ groups }: { groups: { item: Submission; count: number }[] }) {
  return (
    <ul className="divide-y divide-line">
      {groups.map(({ item, count }) => (
        <li key={item.classworkId}>
          <Link to={`/app/classes/${item.classId}/work/${item.classworkId}`} className="flex items-center gap-4 px-4 py-2.5 hover:bg-sunk">
            <span className="w-7 shrink-0 text-right text-lg font-semibold text-ink tabular-nums">{count}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold text-ink">{item.classworkTitle}</span>
              <span className="block truncate text-sm text-muted">{item.className}. Waiting since {item.submittedAt ? agoInline(item.submittedAt) : 'today'}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default function ToGradePage() {
  const { query, groups, total } = useToGrade()
  return (
    <>
      <PageHeader title="To grade" description={total ? `${plural(total, 'submission')} waiting for a mark.` : undefined} />
      <Load query={query}>
        {() => groups.length === 0 ? <Empty title="All graded">New submissions will appear here.</Empty> : <div className="overflow-hidden rounded-2xl border border-line bg-surface"><ToGradeList groups={groups} /></div>}
      </Load>
    </>
  )
}
