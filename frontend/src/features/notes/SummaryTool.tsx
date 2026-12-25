import { useState } from 'react'
import { Badge, Button, Problem } from '@/components/ui'
import { useSend } from '@/lib/query'
import type { Note, NoteSummary } from '@/types'

export default function SummaryTool({ note, onQuote }: { note: Note; onQuote: (text: string) => void }) {
  const [summary, setSummary] = useState<NoteSummary | null>(null)
  const { send, pending, error } = useSend()
  if (!summary) {
    return (
      <div className="grid justify-items-start gap-4 py-2">
        {error && <Problem message={error.message} />}
        <div><h2 className="text-base">Get the short version</h2><p className="mt-1">The points that matter most, and the terms you should be able to define.</p></div>
        <Button disabled={pending} onClick={async () => { const made = await send<NoteSummary>('POST', `/study/notes/${note.id}/summary/`); if (made) setSummary(made) }}>{pending ? 'Reading' : 'Summarise note'}</Button>
      </div>
    )
  }
  return (
    <div className="grid gap-5">
      <div><h2 className="mb-2 text-base">Main points</h2><ul className="grid gap-1">{summary.points.map(point => <li key={point}><button type="button" onClick={() => onQuote(point)} className="flex w-full gap-3 rounded-xl px-2 py-2 text-left text-ink hover:bg-accent-soft"><span aria-hidden className="mt-2.25 size-2 shrink-0 rounded-full bg-accent-solid" />{point}</button></li>)}</ul></div>
      <div><h2 className="mb-2.5 text-base">Terms to know</h2><div className="flex flex-wrap gap-2">{summary.terms.map(term => <Badge key={term} tone="accent">{term}</Badge>)}</div></div>
    </div>
  )
}
