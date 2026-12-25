import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { Bar, Button, Problem } from '@/components/ui'
import { cn, plural } from '@/lib/format'
import { useSend } from '@/lib/query'
import type { Note, Practice } from '@/types'

/** A quiz made from the note. The result moves the topic on the learning path. */
export default function QuizTool({ note }: { note: Note }) {
  const [practice, setPractice] = useState<Practice | null>(null)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [step, setStep] = useState(0)
  const { send, pending, error } = useSend()

  async function start() {
    const made = await send<Practice>('POST', `/study/notes/${note.id}/quiz/`)
    if (made) { setPractice(made); setAnswers({}); setStep(0) }
  }
  async function finish() {
    const marked = await send<Practice>('POST', `/study/practice/${practice!.id}/submit/`, { answers })
    if (marked) setPractice(marked)
  }

  if (!practice) {
    return (
      <div className="grid justify-items-start gap-4 py-2">
        {error && <Problem message={error.message} />}
        <div><h2 className="text-xl">Test yourself on this note</h2><p className="mt-1">Five questions written from what the note says. You’ll see what you missed and why.</p></div>
        {note.bestScore !== null && <p>Your best so far is <b className="text-ink">{note.bestScore}%</b>.</p>}
        <Button disabled={pending} onClick={() => void start()}>{pending ? 'Writing questions' : note.bestScore === null ? 'Make a quiz' : 'Try again'}</Button>
      </div>
    )
  }

  if (practice.score !== null) {
    const { masteryBefore: before, masteryAfter: after } = practice
    return (
      <div className="grid gap-5">
        <div>
          <h2 className="text-xl">{practice.score} of {practice.questions.length} right</h2>
          {after !== null && <div className="mt-3"><p className="mb-2">{before === null ? `You now know this topic at ${after}%.` : after >= before ? `Your level on this topic went from ${before}% to ${after}%.` : `Your level on this topic is now ${after}%. Read the note again, then retry.`}</p><Bar value={after} tone={after >= 80 ? 'good' : 'accent'} label="Topic level" /></div>}
        </div>
        <ol className="thin-scroll grid max-h-96 gap-4 overflow-y-auto">
          {practice.questions.map(question => {
            const right = practice.answers[question.id] === question.answer
            return (
              <li key={question.id} className="flex gap-3">
                <span className={cn('mt-0.5 grid size-6 shrink-0 place-items-center rounded-full', right ? 'bg-good-soft text-good' : 'bg-bad-soft text-bad')}>{right ? <Check size={15} aria-label="Right" /> : <X size={15} aria-label="Wrong" />}</span>
                <span><span className="block font-semibold text-ink">{question.prompt}</span>{!right && <span className="block">You chose “{question.options[practice.answers[question.id]]}”.</span>}<span className="block font-medium text-good">{question.options[question.answer!]}</span></span>
              </li>
            )
          })}
        </ol>
        <Button className="justify-self-start" disabled={pending} onClick={() => void start()}>Try again</Button>
      </div>
    )
  }

  const question = practice.questions[step], last = step === practice.questions.length - 1
  return (
    <div className="grid gap-4">
      <Bar value={(100 * Object.keys(answers).length) / practice.questions.length} label="Quiz progress" />
      <fieldset className="grid gap-2.5">
        <legend className="mb-3 text-base leading-snug font-semibold text-ink">{question.prompt}</legend>
        {question.options.map((option, index) => (
          <label key={index} className={cn('flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-ink has-focus-visible:border-accent', answers[question.id] === index ? 'border-accent bg-accent-soft' : 'border-line hover:border-accent')}>
            <input type="radio" name={question.id} checked={answers[question.id] === index} onChange={() => setAnswers({ ...answers, [question.id]: index })} className="size-4.5 shrink-0 accent-accent-solid" />{option}
          </label>
        ))}
      </fieldset>
      <div className="flex items-center justify-between gap-3">
        <Button variant="secondary" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button>
        <span className="text-sm text-muted">{step + 1} of {plural(practice.questions.length, 'question')}</span>
        {last ? <Button disabled={pending || Object.keys(answers).length < practice.questions.length} onClick={() => void finish()}>Check answers</Button> : <Button disabled={answers[question.id] === undefined} onClick={() => setStep(step + 1)}>Next</Button>}
      </div>
    </div>
  )
}
