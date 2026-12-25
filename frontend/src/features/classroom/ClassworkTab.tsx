import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, ClipboardList, ListChecks, Plus } from 'lucide-react'
import { Button, Empty, Load } from '@/components/ui'
import { due, day } from '@/lib/format'
import { useAll } from '@/lib/query'
import type { Classwork, WorkType } from '@/types'
import type { ClassTabProps } from './ClassPage'
import ClassworkForm from './ClassworkForm'

export const workIcon = { assignment: ClipboardList, quiz: ListChecks, material: BookOpen }

export default function ClassworkTab({ room, canManage }: ClassTabProps) {
  const query = useAll<Classwork>(`/classes/${room.id}/classwork/`)
  const [creating, setCreating] = useState<WorkType | null>(null)
  const topics = [...new Set(query.items.map(item => item.topic || 'Other'))]

  return (
    <>
      {canManage && (
        <div className="mb-6 flex flex-wrap gap-2">
          <Button onClick={() => setCreating('assignment')}><Plus size={18} /> Assignment</Button>
          <Button variant="secondary" onClick={() => setCreating('quiz')}><Plus size={18} /> Quiz</Button>
          <Button variant="secondary" onClick={() => setCreating('material')}><Plus size={18} /> Material</Button>
        </div>
      )}
      <Load query={query}>
        {() => query.items.length === 0
          ? <Empty title="No classwork yet">{canManage ? 'Create an assignment, a quiz or some reading material.' : 'Your teacher hasn’t posted any work here.'}</Empty>
          : topics.map(topic => (
            <section key={topic} className="mb-5">
              <h2 className="mb-2 text-base">{topic}</h2>
              <ul className="overflow-hidden rounded-2xl border border-line bg-surface">
                {query.items.filter(item => (item.topic || 'Other') === topic).map(item => {
                  const Icon = workIcon[item.type]
                  return (
                    <li key={item.id} className="border-b border-line last:border-0">
                      <Link to={`/app/classes/${room.id}/work/${item.id}`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-sunk">
                        <Icon size={18} className="shrink-0 text-muted" />
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold text-ink">{item.title}</span>
                          <span className="text-sm text-muted">{item.type === 'material' ? `Posted ${day(item.createdAt)}` : due(item.dueAt)}</span>
                        </span>
                        {canManage && item.type !== 'material' && <span className="text-sm whitespace-nowrap"><b className="text-lg text-ink">{item.turnedInCount}</b> of {item.assignedCount} in</span>}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
      </Load>
      {creating && <ClassworkForm classId={room.id} type={creating} topics={topics} onClose={() => setCreating(null)} />}
    </>
  )
}
