import { useState } from 'react'
import { Button, inputClass } from '@/components/ui'
import { answerFrom, makeCards, makeQuiz, summarise } from '@/features/notes/engine'
import { cn } from '@/lib/format'
import { heading, lead, section } from './styles'

const sample = 'Photosynthesis is the process plants use to turn light into chemical energy. Chlorophyll is the green pigment that absorbs the light. A stoma is a small opening that lets carbon dioxide into the leaf. Glucose is the sugar a plant makes and stores for later. The light reactions are the first stage, and they release oxygen from water. The Calvin cycle is the second stage, and it builds sugar from carbon dioxide.'
const tools = ['Ask', 'Quiz', 'Flashcards', 'Summary'] as const
type Tool = (typeof tools)[number]

/** Runs for real on whatever is typed into the note. */
export default function StudyDemo() {
  const [text, setText] = useState(sample)
  const [tool, setTool] = useState<Tool>('Ask')
  return (
    <section id="study" className={`${section} pt-14 pb-24 max-md:pb-16`}>
      <h2 className={`${heading} max-w-[24ch]`}>Students study from the notes they already have</h2>
      <p className={lead}>The assistant answers from a student’s own notes and the ones their teachers share, and shows the line it used. This one works: change the note and try it.</p>
      <div className="mt-8 grid overflow-hidden rounded-2xl border border-line lg:grid-cols-2">
        <label className="flex flex-col p-5 sm:p-7">
          <span className="text-lg font-semibold text-ink">Photosynthesis</span>
          <span className="text-sm text-muted">Your note. You can edit it.</span>
          <textarea value={text} onChange={event => setText(event.target.value)} rows={9} className="mt-4 w-full flex-1 resize-none bg-transparent text-base leading-7 text-ink focus:outline-none" />
        </label>
        <div className="flex min-h-100 flex-col border-line max-lg:border-t lg:border-l">
          <div role="tablist" aria-label="Study tools" className="flex gap-6 border-b border-line px-5 sm:px-7">
            {tools.map(name => <button key={name} type="button" role="tab" aria-selected={name === tool} onClick={() => setTool(name)} className={cn('-mb-px border-b-2 py-3 font-medium', name === tool ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink')}>{name}</button>)}
          </div>
          <div className="flex-1 p-5 sm:p-7">
            {tool === 'Ask' && <Ask text={text} />}
            {tool === 'Quiz' && <Quiz key={text} text={text} />}
            {tool === 'Flashcards' && <Cards key={text} text={text} />}
            {tool === 'Summary' && <ul className="grid list-disc gap-2.5 pl-4 marker:text-muted">{summarise(text).points.map(point => <li key={point} className="text-ink">{point}</li>)}</ul>}
          </div>
        </div>
      </div>
    </section>
  )
}

const tooShort = <p>Write at least four sentences that define something, such as “A heap is a tree where …”.</p>

function Ask({ text }: { text: string }) {
  const [question, setQuestion] = useState('What lets carbon dioxide in?')
  const reply = question.trim() ? answerFrom(question, [{ id: 'demo', title: 'Photosynthesis', body: text }]) : null
  return (
    <div className="grid gap-4">
      <input aria-label="Your question" value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask about the note" className={cn(inputClass, 'h-11')} />
      {reply && (
        <div aria-live="polite">
          <p className="text-ink">{reply.text}</p>
          {reply.quotes.map(quote => <blockquote key={quote.text} className="mt-3 text-lg leading-snug text-ink"><mark className="bg-[#fde9b3] text-ink box-decoration-clone px-0.5">{quote.text}</mark></blockquote>)}
        </div>
      )}
      <div className="mt-3 border-t border-line pt-3">
        <p className="text-sm text-muted">Or try one of these</p>
        <ul className="mt-1.5 grid justify-items-start gap-1">{['What does chlorophyll do?', 'Where does oxygen come from?', 'What is the second stage?'].map(item => <li key={item}><button type="button" onClick={() => setQuestion(item)} className="text-accent hover:underline">{item}</button></li>)}</ul>
      </div>
    </div>
  )
}

function Quiz({ text }: { text: string }) {
  const questions = makeQuiz(text, 4)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const question = questions[index]
  if (!question) return tooShort
  return (
    <div>
      <p className="text-sm text-muted">Question {index + 1} of {questions.length}</p>
      <p className="mt-1 text-lg leading-snug font-semibold text-ink">{question.prompt}</p>
      <div className="mt-4 grid gap-2">
        {question.options.map((option, place) => <button key={option} type="button" disabled={picked !== null} onClick={() => setPicked(place)} className={cn('rounded-lg border px-3 py-2.5 text-left text-ink', picked === null ? 'border-line hover:border-muted' : place === question.answer ? 'border-good bg-good-soft' : place === picked ? 'border-bad bg-bad-soft' : 'border-line text-muted')}>{option}</button>)}
      </div>
      {picked !== null && <div className="mt-4 flex items-center justify-between gap-3" aria-live="polite"><span className="font-medium text-ink">{picked === question.answer ? 'That’s right.' : 'Not quite. The right answer is marked.'}</span><Button onClick={() => { setIndex((index + 1) % questions.length); setPicked(null) }}>Next question</Button></div>}
    </div>
  )
}

function Cards({ text }: { text: string }) {
  const cards = makeCards(text)
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const card = cards[index]
  if (!card) return tooShort
  return (
    <div>
      <p className="text-sm text-muted">Card {index + 1} of {cards.length}</p>
      <div className="mt-1 min-h-44"><p className="text-lg font-semibold text-ink">{card.front}</p>{open && <p className="mt-3 border-t border-line pt-3 text-ink">{card.back}</p>}</div>
      <div className="flex gap-2">
        <Button variant="secondary" onClick={() => setOpen(!open)}>{open ? 'Hide answer' : 'Show answer'}</Button>
        <Button onClick={() => { setIndex((index + 1) % cards.length); setOpen(false) }}>Next card</Button>
      </div>
    </div>
  )
}
