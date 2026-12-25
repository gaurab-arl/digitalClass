import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button, FilePicker, IconButton, Modal, Problem, TextArea, TextField, inputClass } from '@/components/ui'
import { addDays, isoDay, words } from '@/lib/format'
import { useSend } from '@/lib/query'
import type { Classwork, FileRef, Question, WorkType } from '@/types'

const blank = (): Question => ({ id: crypto.randomUUID(), prompt: '', options: ['', '', '', ''], answer: 0 })
/** The value a datetime-local input expects, in local time. */
const localInput = (iso: string) => { const date = new Date(iso); return `${isoDay(date)}T${date.toTimeString().slice(0, 5)}` }

/** Creates classwork, or edits it when `work` is given. */
export default function ClassworkForm({ classId, type, work, topics = [], onClose }: { classId: string; type: WorkType; work?: Classwork; topics?: string[]; onClose: () => void }) {
  const [files, setFiles] = useState<FileRef[]>(work?.files ?? [])
  const [questions, setQuestions] = useState<Question[]>(work?.questions.length ? work.questions : [blank()])
  const { send, pending, error } = useSend()
  // Changing questions after people have answered would make their scores wrong.
  const lockQuestions = Boolean(work && work.turnedInCount > 0)

  const change = (id: string, next: Partial<Question>) => setQuestions(list => list.map(item => (item.id === id ? { ...item, ...next } : item)))

  return (
    <Modal title={work ? `Edit ${type}` : `New ${type}`} onClose={onClose} wide>
      <form className="grid gap-4" onSubmit={async event => {
        event.preventDefault()
        const form = new FormData(event.currentTarget)
        const dueAt = form.get('dueAt'), points = form.get('points')
        const body = {
          type, files, title: form.get('title'), topic: form.get('topic'), instructions: form.get('instructions'),
          dueAt: dueAt ? new Date(String(dueAt)).toISOString() : null,
          ...(type === 'assignment' && { points: points ? Number(points) : null }),
          ...(type === 'quiz' && !lockQuestions && { questions, points: questions.length }),
        }
        const saved = await send(work ? 'PATCH' : 'POST', work ? `/classwork/${work.id}/` : `/classes/${classId}/classwork/`, body, work ? 'Changes saved' : `${words(type)} assigned`)
        if (saved) onClose()
      }}>
        {error && <Problem message={error.message} />}
        <TextField label="Title" name="title" required autoFocus defaultValue={work?.title} />
        <TextArea label={type === 'material' ? 'Description' : 'Instructions'} name="instructions" defaultValue={work?.instructions} />
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField label="Topic" name="topic" list="topics" defaultValue={work?.topic} />
          <datalist id="topics">{topics.map(topic => <option key={topic} value={topic} />)}</datalist>
          {type !== 'material' && <TextField label="Due" name="dueAt" type="datetime-local" defaultValue={work?.dueAt ? localInput(work.dueAt) : `${isoDay(addDays(new Date(), 7))}T23:59`} />}
          {type === 'assignment' && <TextField label="Points" name="points" type="number" min={1} max={100} required defaultValue={work?.points ?? 20} />}
        </div>

        {type === 'quiz' && (lockQuestions ? <p className="rounded-xl bg-warn-soft px-4 py-3 text-warn">Students have already answered, so the questions can’t change.</p> : (
          <fieldset className="grid gap-4">
            <legend className="mb-2 text-lg font-semibold text-ink">Questions</legend>
            {questions.map((question, index) => (
              <div key={question.id} className="grid gap-3 rounded-lg bg-sunk p-3">
                <div className="flex items-center gap-2">
                  <input aria-label={`Question ${index + 1}`} required placeholder={`Question ${index + 1}`} value={question.prompt} onChange={event => change(question.id, { prompt: event.target.value })} className={`${inputClass} bg-surface`} />
                  {questions.length > 1 && <IconButton label={`Remove question ${index + 1}`} onClick={() => setQuestions(list => list.filter(item => item.id !== question.id))}><Trash2 size={17} /></IconButton>}
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {question.options.map((option, place) => (
                    <label key={place} className="flex items-center gap-2">
                      <input type="radio" name={`answer-${question.id}`} aria-label={`Option ${place + 1} is correct`} checked={question.answer === place} onChange={() => change(question.id, { answer: place })} className="size-4.5 accent-accent-solid" />
                      <input aria-label={`Option ${place + 1}`} required placeholder={`Option ${place + 1}`} value={option} onChange={event => change(question.id, { options: question.options.map((value, i) => (i === place ? event.target.value : value)) })} className={`${inputClass} min-h-10 bg-surface`} />
                    </label>
                  ))}
                </div>
              </div>
            ))}
            <p className="text-sm">Mark the correct option in each question. Each question is worth one point.</p>
            <Button variant="secondary" size="sm" className="justify-self-start" onClick={() => setQuestions(list => [...list, blank()])}><Plus size={16} /> Add question</Button>
          </fieldset>
        ))}

        {type !== 'quiz' && <FilePicker files={files} onChange={setFiles} />}
        <div className="mt-2 flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={pending}>{work ? 'Save changes' : type === 'material' ? 'Post material' : 'Assign'}</Button>
        </div>
      </form>
    </Modal>
  )
}
