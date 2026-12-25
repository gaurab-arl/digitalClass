import { useState } from 'react'
import { Button, ButtonLink, Card, Empty, Table } from '@/components/ui'
import { agoInline, cn, day, words } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { Account, Admission, Ticket } from '@/types'

type View = 'admissions' | 'accounts' | 'tickets'

/** The office's inbox. Most items can be settled without leaving the page. */
export default function AdminQueue() {
  const [view, setView] = useState<View>('admissions')
  const admissions = useAll<Admission>('/admissions/', { status: 'review' })
  const accounts = useAll<Account>('/accounts/', { status: 'pending' })
  const tickets = useAll<Ticket>('/tickets/')
  const open = tickets.items.filter(item => item.status !== 'resolved')
  const { send, pending } = useSend()
  const views: { id: View; label: string; count: number; to: string }[] = [
    { id: 'admissions', label: 'Applications', count: admissions.items.length, to: '/app/admissions' }, { id: 'accounts', label: 'New accounts', count: accounts.items.length, to: '/app/accounts' }, { id: 'tickets', label: 'Help requests', count: open.length, to: '/app/help' },
  ]
  const set = (path: string, status: string, message: string) => void send('PATCH', path, { status }, message)

  return (
    <Card title="Waiting for the office" flush action={<ButtonLink to={views.find(item => item.id === view)!.to} variant="quiet">Open full list</ButtonLink>}>
      <div role="group" aria-label="Choose a queue" className="flex gap-1 border-b border-line p-2">
        {views.map(item => <button key={item.id} type="button" aria-pressed={item.id === view} onClick={() => setView(item.id)} className={cn('min-h-8 rounded-lg px-3 text-sm font-medium', item.id === view ? 'bg-accent-soft text-accent' : 'text-body hover:bg-sunk')}>{item.label} <span className="tabular-nums">{item.count}</span></button>)}
      </div>
      {view === 'admissions' && (admissions.items.length === 0 ? <Empty title="No applications to review" /> : (
        <Table caption="Applications to review" rows={admissions.items.slice(0, 6)} rowKey={row => row.id} columns={[
          { header: 'Applicant', cell: row => <><span className="font-medium text-ink">{row.fullName}</span><span className="block text-sm text-muted">{row.program}, applied {day(row.appliedOn)}</span></> },
          { header: 'Score', align: 'right', cell: row => row.score },
          { header: 'Decision', align: 'right', cell: row => <span className="flex justify-end gap-2"><Button size="sm" variant="secondary" disabled={pending} onClick={() => set(`/admissions/${row.id}/`, 'approved', `${row.fullName} was approved`)}>Approve</Button><Button size="sm" variant="secondary" disabled={pending} onClick={() => set(`/admissions/${row.id}/`, 'rejected', `${row.fullName} was rejected`)}>Reject</Button></span> },
        ]} />
      ))}
      {view === 'accounts' && (accounts.items.length === 0 ? <Empty title="No accounts to approve" /> : (
        <Table caption="Accounts to approve" rows={accounts.items.slice(0, 6)} rowKey={row => row.id} columns={[
          { header: 'Name', cell: row => <><span className="font-medium text-ink">{row.fullName}</span><span className="block text-sm text-muted">{row.email}</span></> },
          { header: 'Role', cell: row => words(row.role) },
          { header: 'Decision', align: 'right', cell: row => <Button size="sm" variant="secondary" disabled={pending} onClick={() => set(`/accounts/${row.id}/`, 'active', `${row.fullName} can sign in now`)}>Approve</Button> },
        ]} />
      ))}
      {view === 'tickets' && (open.length === 0 ? <Empty title="No open requests" /> : (
        <Table caption="Open help requests" rows={open.slice(0, 6)} rowKey={row => row.id} columns={[
          { header: 'Request', cell: row => <><span className="font-medium text-ink">{row.subject}</span><span className="block text-sm text-muted">{row.raisedBy}, {agoInline(row.createdAt)}</span></> },
          { header: 'Status', wide: true, cell: row => words(row.status) },
          { header: 'Action', align: 'right', cell: row => <Button size="sm" variant="secondary" disabled={pending} onClick={() => set(`/tickets/${row.id}/`, 'resolved', 'Marked as resolved')}>Resolve</Button> },
        ]} />
      ))}
    </Card>
  )
}
