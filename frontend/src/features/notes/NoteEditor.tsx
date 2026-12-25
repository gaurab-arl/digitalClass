import { useState } from 'react'
import { Button, SelectField, TextField } from '@/components/ui'
import { useAll, useSend } from '@/lib/query'
import type { Classroom, Note, SyllabusTopic } from '@/types'

export default function NoteEditor({ note, onDone }: { note: Note; onDone: () => void }) {
  const [title, setTitle] = useState(note.title)
  const [body, setBody] = useState(note.body)
  const [classId, setClassId] = useState(note.classId ?? '')
  const [topicId, setTopicId] = useState(note.topicId ?? '')
  const classes = useAll<Classroom>('/classes/')
  const topics = useAll<SyllabusTopic>(classId ? `/classes/${classId}/topics/` : null)
  const { send, pending } = useSend()
  return (
    <form className="grid gap-4" onSubmit={async event => {
      event.preventDefault()
      if (await send('PATCH', `/study/notes/${note.id}/`, { title: title.trim(), body, classId: classId || null, topicId: topicId || null }, 'Note saved')) onDone()
    }}>
      <TextField label="Title" value={title} onChange={event => setTitle(event.target.value)} required autoFocus onFocus={event => event.target.select()} />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField label="Class" value={classId} onChange={event => { setClassId(event.target.value); setTopicId('') }} options={[{ value: '', label: 'No class' }, ...classes.items.map(item => ({ value: item.id, label: item.name }))]} />
        <SelectField label="Topic" value={topicId} disabled={!classId} onChange={event => setTopicId(event.target.value)} options={[{ value: '', label: 'No topic' }, ...topics.items.map(item => ({ value: item.id, label: item.title }))]} hint="Quizzes on this note move this topic on your path." />
      </div>
      <label className="grid gap-1.5 text-sm font-semibold text-ink">
        Note
        <textarea value={body} onChange={event => setBody(event.target.value)} rows={16} placeholder="Write in full sentences. Defining terms, such as “A heap is …”, gives you better quizzes and cards." className="w-full resize-y rounded-lg border border-line bg-surface px-3 py-2 text-base leading-7 font-normal text-ink focus:border-accent focus:ring-2 focus:ring-accent/25 focus:outline-none" />
      </label>
      <div className="flex justify-end gap-2"><Button variant="secondary" onClick={onDone}>Cancel</Button><Button type="submit" disabled={pending || !title.trim()}>Save note</Button></div>
    </form>
  )
}
