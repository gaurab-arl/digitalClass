import { Link } from 'react-router-dom'
import { Button, Empty, Load, PageHeader } from '@/components/ui'
import { ago, cn } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { Alert } from '@/types'

export default function NotificationsPage() {
  const query = useAll<Alert>('/notifications/')
  const { send, pending } = useSend()
  return (
    <>
      <PageHeader title="Notifications">{query.items.some(item => !item.read) && <Button variant="secondary" disabled={pending} onClick={() => void send('POST', '/notifications/read-all/')}>Mark all read</Button>}</PageHeader>
      <Load query={query}>
        {() => query.items.length === 0 ? <Empty title="You’re all caught up" /> : (
          <ul className="max-w-4xl divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
            {query.items.map(item => (
              <li key={item.id}>
                <Link to={item.link} onClick={() => { if (!item.read) void send('PATCH', `/notifications/${item.id}/`, { read: true }) }} className={cn('flex items-start justify-between gap-4 px-4 py-4 hover:bg-sunk', !item.read && 'bg-accent-soft/50')}>
                  <span><span className="block font-semibold text-ink">{item.title}{!item.read && <span className="sr-only"> (unread)</span>}</span>{item.body}</span>
                  <span className="text-sm whitespace-nowrap text-muted">{ago(item.createdAt)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Load>
    </>
  )
}
