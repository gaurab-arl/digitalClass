import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bar, Button, ButtonLink, Card, Load, inputClass } from '@/components/ui'
import { useAll } from '@/lib/query'
import type { LearningPath } from '@/types'

/** The topics to revise next, across all subjects, with the assistant one line above. */
export default function StudyPanel({ studentId }: { studentId: string }) {
  const query = useAll<LearningPath>(`/students/${studentId}/learning-path/`)
  const [question, setQuestion] = useState('')
  const navigate = useNavigate()
  const rows = query.items.flatMap(path => path.steps.filter(step => step.noteId && step.state !== 'mastered' && step.state !== 'later').map(step => ({ ...step, className: path.className, examOn: path.examOn })))
    .sort((a, b) => (a.mastery ?? 0) - (b.mastery ?? 0)).slice(0, 4)

  return (
    <Card title="Study next" note="Topics you know least" flush action={<ButtonLink to="/app/path" variant="quiet">Learning path</ButtonLink>}>
      <form className="flex gap-2 border-b border-line p-3" onSubmit={event => { event.preventDefault(); if (question.trim()) navigate(`/app/ask?q=${encodeURIComponent(question.trim())}`) }}>
        <input aria-label="Ask your notes" value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask your notes, for example “When is a heuristic admissible?”" className={inputClass} />
        <Button type="submit" disabled={!question.trim()}>Ask</Button>
      </form>
      <Load query={query}>
        {() => rows.length === 0 ? <p className="p-4 text-muted">No weak topics right now. Take a quiz on any note to check.</p> : (
          <ul className="divide-y divide-line">
            {rows.map(row => (
              <li key={row.topicId} className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5">
                <span className="min-w-44 flex-1"><span className="block font-medium text-ink">{row.title}</span><span className="block text-sm text-muted">{row.className}</span></span>
                <span className="flex w-36 items-center gap-2 text-sm tabular-nums">{row.mastery === null ? 'Not tried yet' : <><span className="flex-1"><Bar value={row.mastery} label={`${row.title} level`} /></span>{row.mastery}%</>}</span>
                <span className="flex gap-2"><ButtonLink to={`/app/notes/${row.noteId}`} variant="secondary" size="sm">Read note</ButtonLink><ButtonLink to={`/app/notes/${row.noteId}?tool=quiz`} variant="secondary" size="sm">Quiz me</ButtonLink></span>
              </li>
            ))}
          </ul>
        )}
      </Load>
    </Card>
  )
}
