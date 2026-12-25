import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { RecordForm } from '@/components/ResourcePage'
import { Button, Empty, IconButton, Load, Modal, PageHeader, compactInputClass } from '@/components/ui'
import { useAll, useSend } from '@/lib/query'
import type { Flashcard } from '@/types'
import { useSubjects } from './useSubjects'

export default function FlashcardsPage() {
  const query = useAll<Flashcard>('/study/flashcards/')
  const subjects = useSubjects()
  const [subject, setSubject] = useState('')
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [adding, setAdding] = useState(false)
  const { send, pending, error } = useSend()
  const deck = query.items.filter(card => !subject || card.subject === subject)
  const card = deck[index % (deck.length || 1)]

  const go = (to: number) => { setFlipped(false); setIndex(to) }
  const next = () => go((index + 1) % deck.length)
  const answer = (known: boolean) => { void send('PATCH', `/study/flashcards/${card.id}/`, { known }); next() }

  return (
    <>
      <PageHeader title="Flashcards" description="Make a deck from any note, then keep going until you know every card." />
      <div className="max-w-2xl">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <select aria-label="Subject" value={subject} onChange={event => { setSubject(event.target.value); go(0) }} className={`${compactInputClass} max-w-full`}>
          <option value="">All subjects</option>{subjects.map(item => <option key={item.value}>{item.value}</option>)}
        </select>
        <Button onClick={() => setAdding(true)}><Plus size={18} /> Add card</Button>
      </div>
      <Load query={query}>
        {() => !card ? <Empty title="No cards here">Open a note and choose Cards, or write your own.</Empty> : (
          <>
            <p className="mb-2">Card {(index % deck.length) + 1} of {deck.length}. You know {deck.filter(item => item.known).length}.</p>
            <section aria-live="polite" className="flex min-h-64 flex-col rounded-2xl border border-line bg-surface p-6">
              <p className="text-sm text-muted">{card.subject}</p>
              <p className="my-auto text-xl leading-snug font-semibold text-ink">{card.front}</p>
              {flipped && <p className="mt-4 border-t border-line pt-4 text-lg text-ink">{card.back}</p>}
            </section>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {flipped
                ? <><Button variant="secondary" onClick={() => answer(false)}>Still learning</Button><Button onClick={() => answer(true)}>I know this</Button></>
                : <Button onClick={() => setFlipped(true)}>Show answer</Button>}
              <Button variant="quiet" onClick={next}>Skip</Button>
              <IconButton label="Delete card" onClick={() => { void send('DELETE', `/study/flashcards/${card.id}/`, undefined, 'Card deleted'); setFlipped(false) }}><Trash2 size={17} /></IconButton>
            </div>
          </>
        )}
      </Load>
      {adding && (
        <Modal title="Add a card" onClose={() => setAdding(false)}>
          <RecordForm submitLabel="Add card" pending={pending} errors={error?.fields} onCancel={() => setAdding(false)}
            fields={[{ name: 'subject', label: 'Subject', type: 'select', options: subjects, full: true }, { name: 'front', label: 'Question', type: 'textarea', required: true }, { name: 'back', label: 'Answer', type: 'textarea', required: true }]}
            onSubmit={async values => { if (await send('POST', '/study/flashcards/', values, 'Card added')) setAdding(false) }} />
        </Modal>
      )}
      </div>
    </>
  )
}
