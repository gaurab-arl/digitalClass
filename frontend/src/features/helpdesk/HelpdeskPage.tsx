import { useState } from 'react'
import { Plus } from 'lucide-react'
import { RecordForm } from '@/components/ResourcePage'
import { Button, Empty, Load, Modal, PageHeader, Tabs } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import { ago, cn } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { Ticket } from '@/types'
import Thread, { categories } from './Thread'

type View = 'open' | 'resolved'
const viewOf = (item: Ticket): View => (item.status === 'resolved' ? 'resolved' : 'open')

export default function HelpdeskPage() {
  const { user } = useAuth()
  const isAdmin = user!.role === 'admin'
  const query = useAll<Ticket>('/tickets/')
  const [view, setView] = useState<View>('open')
  const [chosen, setChosen] = useState('')
  const [asking, setAsking] = useState(false)
  const { send, pending, error } = useSend()
  const list = query.items.filter(item => viewOf(item) === view)
  const current = list.find(item => item.id === chosen) ?? list[0]
  const count = (value: View) => query.items.filter(item => viewOf(item) === value).length

  return (
    <>
      <PageHeader title="Help desk" description={isAdmin ? 'Requests from students, parents and staff.' : 'Ask the college office for help, report a problem or give feedback.'}>
        {!isAdmin && <Button onClick={() => setAsking(true)}><Plus size={18} /> New request</Button>}
      </PageHeader>
      <Tabs label="Filter requests" value={view} onChange={setView} items={[{ value: 'open', label: 'Open', count: count('open') }, { value: 'resolved', label: 'Resolved', count: count('resolved') }]} />
      <Load query={query}>
        {() => !current ? <Empty title={view === 'open' ? 'No open requests' : 'Nothing resolved yet'} /> : (
          <div className="grid items-start gap-6 md:grid-cols-[300px_1fr]">
            <ul className="overflow-hidden rounded-2xl border border-line bg-surface">
              {list.map(item => (
                <li key={item.id} className="border-b border-line last:border-0">
                  <button type="button" aria-pressed={item.id === current.id} onClick={() => setChosen(item.id)} className={cn('w-full px-4 py-3 text-left', item.id === current.id ? 'bg-accent-soft' : 'hover:bg-sunk')}>
                    <span className="block font-semibold text-ink">{item.subject}</span>
                    <span className="text-sm text-muted">{isAdmin && `${item.raisedBy}, `}{ago(item.createdAt)}</span>
                  </button>
                </li>
              ))}
            </ul>
            <Thread key={current.id} ticket={current} isAdmin={isAdmin} />
          </div>
        )}
      </Load>
      {asking && (
        <Modal title="New request" onClose={() => setAsking(false)}>
          <RecordForm submitLabel="Send request" pending={pending} errors={error?.fields} onCancel={() => setAsking(false)}
            fields={[
              { name: 'subject', label: 'What is it about?', required: true, full: true },
              { name: 'category', label: 'Type', type: 'select', options: categories, full: true },
              { name: 'body', label: 'Details', type: 'textarea', required: true },
            ]}
            onSubmit={async values => {
              const made = await send<Ticket>('POST', '/tickets/', values, 'Request sent')
              if (made) { setChosen(made.id); setView('open'); setAsking(false) }
            }} />
        </Modal>
      )}
    </>
  )
}
