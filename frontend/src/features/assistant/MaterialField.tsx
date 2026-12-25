import { Button, TextArea } from '@/components/ui'
import { useAll } from '@/lib/query'
import type { Note } from '@/types'

/** The text the assistant works from: pasted, or taken from a note already shared with a class. */
export default function MaterialField({ text, onText, error }: { text: string; onText: (text: string) => void; error?: string }) {
  const notes = useAll<Note>('/study/notes/').items
  return (
    <div className="grid gap-3">
      {notes.length > 0 && <div className="flex flex-wrap items-center gap-2"><span className="text-sm font-semibold text-ink">Start from a class note</span>{notes.slice(0, 4).map(note => <Button key={note.id} variant="secondary" size="sm" onClick={() => onText(note.body)}>{note.title}</Button>)}</div>}
      <TextArea label="Your material" rows={14} value={text} onChange={event => onText(event.target.value)} error={error} placeholder="Paste lecture notes, a textbook section or your own summary." hint="Works best with full sentences that define terms, such as “A heap is a complete binary tree in which …”" />
    </div>
  )
}
