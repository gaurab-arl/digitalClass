import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Bar, Button, Card, IconButton, Load, inputClass } from '@/components/ui'
import { useAll, useSend } from '@/lib/query'
import { cn } from '@/lib/format'
import type { SyllabusTopic } from '@/types'
import type { ClassTabProps } from './ClassPage'

export default function SyllabusTab({ room, canManage }: ClassTabProps) {
  const query = useAll<SyllabusTopic>(`/classes/${room.id}/topics/`)
  const { send, pending } = useSend()
  const [title, setTitle] = useState('')
  const done = query.items.filter(topic => topic.done).length
  const share = query.items.length ? (100 * done) / query.items.length : 0

  return (
    <Load query={query}>
      {() => (
        <Card title={query.items.length ? `${done} of ${query.items.length} topics taught` : 'No topics yet'} className="max-w-3xl">
          <Bar value={share} label="Syllabus covered" />
          <ul className="mt-4">
            {query.items.map(topic => (
              <li key={topic.id} className="flex items-center gap-3 border-b border-line last:border-0">
                <label className={cn('flex min-h-12 flex-1 items-center gap-3 font-medium', topic.done ? 'text-muted' : 'text-ink', canManage && 'cursor-pointer')}>
                  <input type="checkbox" checked={topic.done} disabled={!canManage} onChange={() => void send('PATCH', `/topics/${topic.id}/`, { done: !topic.done })} className="size-5 accent-accent-solid" />
                  {topic.title}
                </label>
                {canManage && <IconButton label={`Delete ${topic.title}`} onClick={() => void send('DELETE', `/topics/${topic.id}/`, undefined, 'Topic deleted')}><Trash2 size={16} /></IconButton>}
              </li>
            ))}
          </ul>
          {canManage && (
            <form className="mt-4 flex gap-2" onSubmit={async event => { event.preventDefault(); if (await send('POST', `/classes/${room.id}/topics/`, { title: title.trim() })) setTitle('') }}>
              <input aria-label="New topic" placeholder="Add a topic" value={title} onChange={event => setTitle(event.target.value)} className={inputClass} />
              <Button type="submit" disabled={pending || !title.trim()}>Add topic</Button>
            </form>
          )}
        </Card>
      )}
    </Load>
  )
}
