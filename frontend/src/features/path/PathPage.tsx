import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bar, Button, ButtonLink, Card, Empty, Load, PageHeader, Table } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import { cn, day } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { LearningPath, Note, PathStep } from '@/types'

const mastered = (path: LearningPath) => path.steps.filter(step => step.state === 'mastered').length

function advice(step: PathStep | undefined) {
  if (!step) return 'Every topic taught so far is above 80%. A short quiz every couple of weeks keeps it that way.'
  if (step.mastery === null) return `${step.title} has been taught and you haven’t tried it yet. Read the note, then take a quiz.`
  return `You know ${step.title} at ${step.mastery}%. Reach 80% to move on. One or two more quizzes should do it.`
}

export default function PathPage() {
  const { user } = useAuth()
  const query = useAll<LearningPath>(`/students/${user!.profileId}/learning-path/`)
  const [classId, setClassId] = useState('')
  const { send, pending } = useSend()
  const navigate = useNavigate()

  async function write(path: LearningPath, step: PathStep) {
    const note = await send<Note>('POST', '/study/notes/', { title: step.title, body: '', classId: path.classId, topicId: step.topicId })
    if (note) navigate(`/app/notes/${note.id}?edit=1`)
  }

  return (
    <>
      <PageHeader title="Learning path" description="Topics in the order they are taught. Your level comes from the quizzes you take on your notes.">
        <ButtonLink to="/app/planner" variant="secondary">Plan my week</ButtonLink>
      </PageHeader>
      <Load query={query}>
        {() => {
          const path = query.items.find(item => item.classId === classId) ?? query.items[0]
          if (!path) return <Empty title="No path yet">Join a class, and its topics become your path.</Empty>
          const next = path.steps.find(step => step.state === 'next')
          return (
            <div className="grid items-start gap-5 lg:grid-cols-[250px_minmax(0,1fr)]">
              <Card title="Subjects" flush>
                <ul className="divide-y divide-line">
                  {query.items.map(item => (
                    <li key={item.classId}>
                      <button type="button" aria-pressed={item === path} onClick={() => setClassId(item.classId)} className={cn('w-full px-4 py-2.5 text-left', item === path ? 'bg-accent-soft' : 'hover:bg-sunk')}>
                        <span className={cn('block font-medium', item === path ? 'text-accent' : 'text-ink')}>{item.className}</span>
                        <span className="text-sm text-muted">{mastered(item)} of {item.steps.length} known{item.examOn && `, exam ${day(item.examOn).replace(/ \d{4}$/, '')}`}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </Card>
              <Card title={path.className} note={`${mastered(path)} of ${path.steps.length} topics known`} flush>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
                  <p className="max-w-[64ch]"><span className="font-medium text-ink">Next: </span>{advice(next)}</p>
                  {next && (next.noteId ? <ButtonLink to={`/app/notes/${next.noteId}?tool=quiz`}>Quiz me on this</ButtonLink> : <Button disabled={pending} onClick={() => void write(path, next)}>Write a note</Button>)}
                </div>
                <Table caption={`Topics in ${path.className}`} rows={path.steps} rowKey={step => step.topicId} columns={[
                  { header: 'Topic', cell: step => <span className={cn(step.state === 'later' ? 'text-muted' : 'font-medium text-ink')}>{path.steps.indexOf(step) + 1}. {step.title}</span> },
                  { header: 'Your level', cell: step => step.mastery === null ? <span className="text-muted">{step.state === 'later' ? 'Not taught yet' : 'Not tried yet'}</span> : <span className="flex items-center gap-2.5 sm:w-40"><span className="flex-1 max-sm:hidden"><Bar value={step.mastery} tone={step.mastery >= 80 ? 'good' : 'accent'} label={`${step.title} level`} /></span><span className="w-9 text-right tabular-nums">{step.mastery}%</span></span> },
                  { header: 'Study', align: 'right', cell: step => step.noteId
                    ? <span className="flex justify-end gap-4 max-sm:gap-3"><ButtonLink variant="quiet" to={`/app/notes/${step.noteId}`}>Note</ButtonLink><ButtonLink variant="quiet" to={`/app/notes/${step.noteId}?tool=quiz`}>Quiz</ButtonLink><ButtonLink variant="quiet" className="max-md:hidden" to={`/app/notes/${step.noteId}?tool=cards`}>Cards</ButtonLink></span>
                    : <Button variant="quiet" disabled={pending} onClick={() => void write(path, step)}>Write a note</Button> },
                ]} />
              </Card>
            </div>
          )
        }}
      </Load>
    </>
  )
}
