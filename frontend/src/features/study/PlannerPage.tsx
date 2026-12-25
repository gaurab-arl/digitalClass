import { useState } from 'react'
import { Plus, Trash2, WandSparkles } from 'lucide-react'
import { RecordForm } from '@/components/ResourcePage'
import { Button, Empty, IconButton, Load, Modal, PageHeader, useToast } from '@/components/ui'
import { cn, isoDay, plural, shortDay } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { StudySession } from '@/types'
import { useSubjects } from './useSubjects'

export default function PlannerPage() {
  const query = useAll<StudySession>('/study/sessions/')
  const subjects = useSubjects()
  const [adding, setAdding] = useState(false)
  const { send, pending, error } = useSend()
  const toast = useToast()
  async function planWeek() {
    const made = await send<{ created: number }>('POST', '/study/sessions/plan/')
    if (made) toast(made.created ? `Added ${plural(made.created, 'session')} on your weakest topics` : 'Your weakest topics are already planned')
  }
  const sessions = [...query.items].sort((a, b) => a.date.localeCompare(b.date))
  const dates = [...new Set(sessions.map(item => item.date))]
  const minutes = sessions.filter(item => item.done).reduce((sum, item) => sum + item.minutes, 0)
  return (
    <div className="max-w-4xl">
      <PageHeader title="Planner" description={`${plural(minutes, 'minute')} studied so far. Let the planner fill your week from your learning path, or add a session yourself.`}>
        <Button variant="secondary" onClick={() => setAdding(true)}><Plus size={18} /> Add session</Button>
        <Button disabled={pending} onClick={() => void planWeek()}><WandSparkles size={18} /> Plan my week</Button>
      </PageHeader>
      <Load query={query}>
        {() => dates.length === 0 ? <Empty title="Nothing planned">Short, regular sessions work best. Plan your first one.</Empty> : (
          <div className="grid gap-5">
            {dates.map(date => (
              <section key={date}>
                <h2 className="mb-2 text-lg">{date === isoDay() ? 'Today' : shortDay(date)}</h2>
                <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
                  {sessions.filter(item => item.date === date).map(item => (
                    <li key={item.id} className="flex items-center gap-3 pr-3 pl-5">
                      <label className="flex flex-1 cursor-pointer items-center gap-4 py-3.5">
                        <input type="checkbox" checked={item.done} onChange={() => void send('PATCH', `/study/sessions/${item.id}/`, { done: !item.done })} className="size-5 accent-accent-solid" />
                        <span><span className={cn('block font-semibold', item.done ? 'text-muted line-through' : 'text-ink')}>{item.topic}</span><span className="text-sm text-muted">{item.subject}, {item.minutes} minutes</span></span>
                      </label>
                      <IconButton label={`Delete ${item.topic}`} onClick={() => void send('DELETE', `/study/sessions/${item.id}/`)}><Trash2 size={17} /></IconButton>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </Load>
      {adding && (
        <Modal title="Plan a session" onClose={() => setAdding(false)}>
          <RecordForm submitLabel="Add session" pending={pending} errors={error?.fields} onCancel={() => setAdding(false)}
            fields={[
              { name: 'topic', label: 'What will you study?', required: true, full: true },
              { name: 'subject', label: 'Subject', type: 'select', options: subjects, full: true },
              { name: 'date', label: 'Date', type: 'date', required: true, initial: isoDay() },
              { name: 'minutes', label: 'Minutes', type: 'number', required: true, initial: 45 },
            ]}
            onSubmit={async values => { if (await send('POST', '/study/sessions/', values, 'Session planned')) setAdding(false) }} />
        </Modal>
      )}
    </div>
  )
}
