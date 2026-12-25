import { useState } from 'react'
import { WandSparkles } from 'lucide-react'
import { Button, Card, Empty, FileList, Load, Person, Status, Tabs, TextArea, TextField } from '@/components/ui'
import { cn, day, time } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { Classwork, Submission } from '@/types'

type View = 'turned_in' | 'returned' | 'waiting'
const belongs = (item: Submission, view: View) => (view === 'waiting' ? item.status === 'assigned' || item.status === 'missing' : item.status === view)

/** Pick a student on the left, mark their work on the right. Returning one moves on to the next. */
export default function Grading({ work }: { work: Classwork }) {
  const query = useAll<Submission>(`/classwork/${work.id}/submissions/`)
  const [view, setView] = useState<View>('turned_in')
  const [chosen, setChosen] = useState<string | null>(null)
  const list = query.items.filter(item => belongs(item, view))
  const current = list.find(item => item.id === chosen) ?? list[0]
  const count = (value: View) => query.items.filter(item => belongs(item, value)).length

  return (
    <Card title="Student work">
      <Tabs label="Filter student work" value={view} onChange={setView} items={[
        { value: 'turned_in', label: 'To grade', count: count('turned_in') }, { value: 'returned', label: 'Returned', count: count('returned') }, { value: 'waiting', label: 'Not turned in', count: count('waiting') },
      ]} />
      <Load query={query}>
        {() => !current ? <Empty title={view === 'turned_in' ? 'Nothing left to grade' : 'No one here'} /> : (
          <div className="grid gap-6 md:grid-cols-[220px_1fr]">
            <ul className="thin-scroll max-h-110 overflow-y-auto max-md:max-h-48">
              {list.map(item => (
                <li key={item.id}>
                  <button type="button" aria-pressed={item.id === current.id} onClick={() => setChosen(item.id)} className={cn('w-full rounded-xl px-2.5 py-2 text-left', item.id === current.id ? 'bg-accent-soft' : 'hover:bg-sunk')}>
                    <Person name={item.studentName} detail={item.score !== null ? `${item.score} of ${item.points}` : item.late ? 'Late' : undefined} />
                  </button>
                </li>
              ))}
            </ul>
            <GradeForm key={current.id} work={work} item={current} />
          </div>
        )}
      </Load>
    </Card>
  )
}

function GradeForm({ work, item }: { work: Classwork; item: Submission }) {
  const { send, pending, error } = useSend()
  const [score, setScore] = useState(item.score === null ? '' : String(item.score))
  const [feedback, setFeedback] = useState(item.feedback)

  async function suggest() {
    const draft = await send<{ feedback: string }>('POST', `/submissions/${item.id}/suggest-feedback/`, { score: Number(score) })
    if (draft) setFeedback(draft.feedback)
  }
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="mr-auto text-base">{item.studentName}</h3>
        <Status value={item.status} />{item.late && <Status value="late" />}
      </div>
      {item.submittedAt ? (
        <>
          <p className="mt-1 text-sm text-muted">Turned in {day(item.submittedAt)} at {time(item.submittedAt)}</p>
          {item.text && <p className="mt-4 whitespace-pre-line text-ink">{item.text}</p>}
          <div className="mt-4"><FileList files={item.files} /></div>
          {work.type === 'quiz' && <p className="mt-4">{work.questions.filter(question => item.answers[question.id] === question.answer).length} of {work.questions.length} answers are correct.</p>}
        </>
      ) : <p className="mt-3">{item.status === 'missing' ? 'Nothing was turned in. You can still give a mark.' : 'Waiting for this student.'}</p>}
      {item.status !== 'assigned' && (
        <form className="mt-5 grid gap-4 border-t border-line pt-5" onSubmit={event => {
          event.preventDefault()
          void send('PATCH', `/submissions/${item.id}/`, { score: score === '' ? null : Number(score), feedback }, `Returned to ${item.studentName}`)
        }}>
          <TextField label={`Mark out of ${item.points}`} name="score" type="number" step="0.5" min={0} max={item.points ?? 100} required value={score} onChange={event => setScore(event.target.value)} className="max-w-44" error={error?.fields.score} />
          <div className="grid gap-2">
            <TextArea label="Feedback" name="feedback" value={feedback} onChange={event => setFeedback(event.target.value)} />
            <Button variant="quiet" size="sm" className="justify-self-start" disabled={pending || score === ''} onClick={() => void suggest()}><WandSparkles size={16} /> {score === '' ? 'Enter a mark to get a draft' : 'Draft feedback for me'}</Button>
          </div>
          <Button type="submit" className="justify-self-start" disabled={pending}>{item.status === 'returned' ? 'Update mark' : 'Return with mark'}</Button>
        </form>
      )}
    </div>
  )
}
