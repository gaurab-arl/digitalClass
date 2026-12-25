import { useState } from 'react'
import { Button, ButtonLink, Problem } from '@/components/ui'
import { plural } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { Flashcard, Note } from '@/types'

export default function CardsTool({ note }: { note: Note }) {
  const cards = useAll<Flashcard>('/study/flashcards/').items.filter(card => card.noteId === note.id)
  const [open, setOpen] = useState<string | null>(null)
  const { send, pending, error } = useSend()
  const make = () => void send('POST', `/study/notes/${note.id}/cards/`, undefined, 'Flashcards ready')

  if (cards.length === 0) {
    return (
      <div className="grid justify-items-start gap-4 py-2">
        {error && <Problem message={error.message} />}
        <div><h2 className="text-base">Turn this note into flashcards</h2><p className="mt-1">Each key term becomes a question, with your own sentence as the answer.</p></div>
        <Button disabled={pending} onClick={make}>{pending ? 'Making cards' : 'Make flashcards'}</Button>
      </div>
    )
  }
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-base">{plural(cards.length, 'card')}</h2><span className="flex gap-2"><Button variant="quiet" size="sm" disabled={pending} onClick={make}>Make again</Button><ButtonLink to="/app/flashcards" size="sm">Practise</ButtonLink></span></div>
      <ul className="thin-scroll grid max-h-110 gap-2.5 overflow-y-auto">
        {cards.map(card => (
          <li key={card.id}>
            <button type="button" aria-expanded={open === card.id} onClick={() => setOpen(open === card.id ? null : card.id)} className="w-full rounded-lg border border-line px-3 py-2.5 text-left hover:border-muted">
              <span className="block font-semibold text-ink">{card.front}</span>{open === card.id ? <span className="mt-1 block">{card.back}</span> : <span className="text-sm text-muted">Show answer</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
