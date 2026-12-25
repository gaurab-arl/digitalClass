import { useState } from 'react'
import { Button, Card, SelectField, Status, inputClass } from '@/components/ui'
import { ago, words } from '@/lib/format'
import { useSend } from '@/lib/query'
import type { Ticket } from '@/types'

export const categories = [{ value: 'facilities', label: 'Rooms and equipment' }, { value: 'academic', label: 'Classes and marks' }, { value: 'accounts', label: 'Fees and accounts' }, { value: 'feedback', label: 'Feedback or complaint' }]

export default function Thread({ ticket, isAdmin }: { ticket: Ticket; isAdmin: boolean }) {
  const [reply, setReply] = useState('')
  const { send, pending } = useSend()
  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base">{ticket.subject}</h2>
          <p className="text-sm text-muted">{ticket.raisedBy}, {categories.find(item => item.value === ticket.category)?.label.toLowerCase()}</p>
        </div>
        {isAdmin
          ? <SelectField label="Status" value={ticket.status} onChange={event => void send('PATCH', `/tickets/${ticket.id}/`, { status: event.target.value }, 'Status changed')} options={['open', 'in_progress', 'resolved'].map(value => ({ value, label: words(value) }))} />
          : <Status value={ticket.status} />}
      </div>
      <p className="mt-4 whitespace-pre-line text-ink">{ticket.body}</p>
      <ul className="mt-5 grid gap-3">
        {ticket.replies.map(item => <li key={item.id} className="rounded-2xl bg-sunk px-4 py-3"><span className="font-semibold text-ink">{item.authorName}</span> <span className="text-sm text-muted">{ago(item.createdAt)}</span><p>{item.body}</p></li>)}
      </ul>
      {ticket.status !== 'resolved' && (
        <form className="mt-5 flex gap-2" onSubmit={async event => { event.preventDefault(); if (await send('POST', `/tickets/${ticket.id}/replies/`, { body: reply.trim() })) setReply('') }}>
          <input aria-label="Reply" placeholder="Write a reply" value={reply} onChange={event => setReply(event.target.value)} className={inputClass} />
          <Button type="submit" className="min-h-11" disabled={pending || !reply.trim()}>Send</Button>
        </form>
      )}
    </Card>
  )
}
