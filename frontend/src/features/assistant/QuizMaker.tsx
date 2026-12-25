import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import { Button, Card, IconButton, SelectField, TextField, inputClass } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import { addDays, isoDay, plural } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { Classroom, Classwork, Question, SyllabusTopic } from '@/types'
import MaterialField from './MaterialField'

export default function QuizMaker({ text, onText }: { text: string; onText: (text: string) => void }) {
  const { user } = useAuth()
  const [count, setCount] = useState('5')
  const [questions, setQuestions] = useState<Question[]>([])
  const [classId, setClassId] = useState('')
  const classes = useAll<Classroom>('/classes/').items.filter(room => room.teacherId === user!.profileId && !room.archived)
  const room = classId || classes[0]?.id
  const topics = useAll<SyllabusTopic>(room ? `/classes/${room}/topics/` : null)
  const draft = useSend(), assign = useSend()
  const navigate = useNavigate()
  const change = (id: string, next: Partial<Question>) => setQuestions(list => list.map(item => (item.id === id ? { ...item, ...next } : item)))

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Card>
        <form className="grid gap-4" onSubmit={async event => {
          event.preventDefault()
          const made = await draft.send<{ questions: Question[] }>('POST', '/assistant/quiz/', { text, count: Number(count) })
          if (made) setQuestions(made.questions.map(item => ({ ...item, id: crypto.randomUUID() })))
        }}>
          <MaterialField text={text} onText={onText} error={draft.error?.fields.text} />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SelectField label="Questions" value={count} onChange={event => setCount(event.target.value)} options={['5', '8', '10'].map(value => ({ value, label: `Up to ${value}` }))} />
            <Button type="submit" disabled={draft.pending || !text.trim()}>{draft.pending ? 'Writing questions' : questions.length ? 'Draft again' : 'Draft questions'}</Button>
          </div>
        </form>
      </Card>

      {questions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line p-6"><h2>Your questions appear here</h2><p className="mt-1 max-w-[52ch] text-muted">Change the wording, pick a different answer or remove any you don’t like. Then assign the quiz to a class.</p></div>
      ) : (
        <Card title={plural(questions.length, 'question')}>
          <form className="grid gap-5" onSubmit={async event => {
            event.preventDefault()
            const form = new FormData(event.currentTarget)
            const work = await assign.send<Classwork>('POST', `/classes/${room}/classwork/`, { type: 'quiz', title: form.get('title'), topic: form.get('topic'), instructions: '', files: [], questions, points: questions.length, dueAt: new Date(String(form.get('dueAt'))).toISOString() }, 'Quiz assigned')
            if (work) navigate(`/app/classes/${room}/work/${work.id}`)
          }}>
            <ol className="thin-scroll grid max-h-130 gap-4 overflow-y-auto pr-1">
              {questions.map((question, index) => (
                <li key={question.id} className="rounded-lg bg-sunk p-3">
                  <div className="flex items-start gap-2">
                    <textarea aria-label={`Question ${index + 1}`} required rows={2} value={question.prompt} onChange={event => change(question.id, { prompt: event.target.value })} className={`${inputClass} bg-surface py-2 font-semibold`} />
                    <IconButton label={`Remove question ${index + 1}`} onClick={() => setQuestions(list => list.filter(item => item.id !== question.id))}><Trash2 size={17} /></IconButton>
                  </div>
                  {question.options.map((option, place) => (
                    <label key={place} className="mt-2 flex items-center gap-2.5">
                      <input type="radio" name={question.id} aria-label={`Option ${place + 1} is correct`} checked={question.answer === place} onChange={() => change(question.id, { answer: place })} className="size-4.5 shrink-0 accent-accent-solid" />
                      <input aria-label={`Question ${index + 1}, option ${place + 1}`} required value={option} onChange={event => change(question.id, { options: question.options.map((value, i) => (i === place ? event.target.value : value)) })} className={`${inputClass} min-h-10 bg-surface`} />
                    </label>
                  ))}
                </li>
              ))}
            </ol>
            <div className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
              <TextField label="Quiz title" name="title" required className="sm:col-span-2" />
              <SelectField label="Class" value={room} onChange={event => setClassId(event.target.value)} options={classes.map(item => ({ value: item.id, label: `${item.name}, ${item.section}` }))} />
              <SelectField label="Topic" name="topic" options={topics.items.map(item => ({ value: item.title, label: item.title }))} />
              <TextField label="Due" name="dueAt" type="datetime-local" required defaultValue={`${isoDay(addDays(new Date(), 3))}T20:00`} />
              <Button type="submit" className="min-h-11 self-end" disabled={assign.pending || !room}>Assign to class</Button>
            </div>
          </form>
        </Card>
      )}
    </div>
  )
}
