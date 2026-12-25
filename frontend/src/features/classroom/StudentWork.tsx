import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { Button, Card, Confirm, FileList, FilePicker, Modal, Status, TextArea } from '@/components/ui'
import { cn, day, plural, time } from '@/lib/format'
import { useSend } from '@/lib/query'
import type { Classwork, FileRef, Submission } from '@/types'

/** What was turned in and what came back. Shared by students and parents. */
export function ReturnedWork({ submission }: { submission: Submission }) {
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Status value={submission.status} />
        {submission.late && <Status value="late" />}
      </div>
      {submission.score !== null && <p className="text-2xl font-semibold text-ink">{submission.score}<span className="text-xl text-muted"> of {submission.points}</span></p>}
      {submission.feedback && <div><h3 className="text-base">Feedback</h3><p className="mt-1">{submission.feedback}</p></div>}
      {submission.submittedAt && <p className="text-sm text-muted">Turned in {day(submission.submittedAt)} at {time(submission.submittedAt)}</p>}
      {submission.text && <p className="whitespace-pre-line text-ink">{submission.text}</p>}
      <FileList files={submission.files} />
      {submission.status === 'missing' && <p>This wasn’t turned in by the due date.</p>}
      {submission.status === 'assigned' && <p>Not turned in yet.</p>}
    </div>
  )
}

export function StudentWork({ work, submission }: { work: Classwork; submission: Submission }) {
  const [text, setText] = useState(submission.text)
  const [files, setFiles] = useState<FileRef[]>(submission.files)
  const [quiz, setQuiz] = useState(false)
  const { send, pending } = useSend()
  const open = submission.status === 'assigned' || submission.status === 'missing'
  const url = `/classwork/${work.id}/submission/`

  if (!open) {
    return (
      <Card title="Your work">
        <ReturnedWork submission={submission} />
        {submission.status === 'turned_in' && <Button variant="secondary" className="mt-5 w-full" disabled={pending} onClick={() => void send('DELETE', url, undefined, 'You can edit your work again')}>Take back and edit</Button>}
        {work.type === 'quiz' && <Button variant="secondary" className="mt-5 w-full" onClick={() => setQuiz(true)}>Review answers</Button>}
        {quiz && <QuizReview work={work} submission={submission} onClose={() => setQuiz(false)} />}
      </Card>
    )
  }

  if (work.type === 'quiz') {
    return (
      <Card title="Your quiz">
        <div className="mb-4"><Status value={submission.status} /></div>
        <p>{plural(work.questions.length, 'question')}. You can submit once, and you’ll see your score straight away.</p>
        <Button className="mt-5 w-full" onClick={() => setQuiz(true)}>Start quiz</Button>
        {quiz && <QuizPlayer work={work} onClose={() => setQuiz(false)} />}
      </Card>
    )
  }

  return (
    <Card title="Your work" action={<Status value={submission.status} />}>
      <form className="grid gap-4" onSubmit={event => { event.preventDefault(); void send('POST', url, { text: text.trim(), files }, 'Turned in') }}>
        <TextArea label="Answer or note" value={text} onChange={event => setText(event.target.value)} />
        <FilePicker files={files} onChange={setFiles} />
        {submission.status === 'missing' && <p className="text-sm text-warn">The due date has passed. This will be marked late.</p>}
        <Button type="submit" className="min-h-11" disabled={pending || (!text.trim() && files.length === 0)}>Turn in</Button>
      </form>
    </Card>
  )
}

function QuizPlayer({ work, onClose }: { work: Classwork; onClose: () => void }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [leaving, setLeaving] = useState(false)
  const { send, pending } = useSend()
  const question = work.questions[step]
  const answered = Object.keys(answers).length
  const last = step === work.questions.length - 1
  const leave = () => (answered ? setLeaving(true) : onClose())

  return (
    <Modal title={work.title} onClose={leave} wide>
      <p className="mb-4 text-muted">Question {step + 1} of {work.questions.length}</p>
      <fieldset>
        <legend className="mb-4 text-lg leading-snug font-semibold text-ink">{question.prompt}</legend>
        <div className="grid gap-2.5">
          {question.options.map((option, index) => (
            <label key={index} className={cn('flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-ink has-focus-visible:border-accent', answers[question.id] === index ? 'border-accent bg-accent-soft' : 'border-line hover:border-accent')}>
              <input type="radio" name={question.id} checked={answers[question.id] === index} onChange={() => setAnswers({ ...answers, [question.id]: index })} className="size-4.5 accent-accent-solid" />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 flex items-center justify-between gap-3">
        <Button variant="secondary" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button>
        {last
          ? <Button disabled={pending || answered < work.questions.length} onClick={() => void send('POST', `/classwork/${work.id}/submission/`, { answers }, 'Quiz submitted')}>Submit quiz</Button>
          : <Button onClick={() => setStep(step + 1)}>Next</Button>}
      </div>
      {last && answered < work.questions.length && <p className="mt-3 text-right text-sm text-warn">{plural(work.questions.length - answered, 'question')} still to answer.</p>}
      {leaving && <Confirm title="Leave the quiz?" message="Your answers so far won’t be kept." action="Leave quiz" onClose={() => setLeaving(false)} onConfirm={onClose} />}
    </Modal>
  )
}

function QuizReview({ work, submission, onClose }: { work: Classwork; submission: Submission; onClose: () => void }) {
  return (
    <Modal title="Your answers" onClose={onClose} wide>
      <ol className="grid gap-5">
        {work.questions.map((question, index) => {
          const given = submission.answers[question.id], right = given === question.answer
          return (
            <li key={question.id} className="flex gap-3">
              <span className={cn('mt-0.5 grid size-7 shrink-0 place-items-center rounded-full', right ? 'bg-good-soft text-good' : 'bg-bad-soft text-bad')}>{right ? <Check size={17} aria-label="Correct" /> : <X size={17} aria-label="Incorrect" />}</span>
              <div>
                <p className="font-semibold text-ink">{index + 1}. {question.prompt}</p>
                <p>You chose {question.options[given] ?? 'nothing'}.</p>
                {!right && question.answer !== null && <p className="font-medium text-good">Correct answer: {question.options[question.answer]}</p>}
              </div>
            </li>
          )
        })}
      </ol>
    </Modal>
  )
}
