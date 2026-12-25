import { Link } from 'react-router-dom'
import { ButtonLink, Card, Load } from '@/components/ui'
import { ago } from '@/lib/format'
import { useAll } from '@/lib/query'
import type { Notice } from '@/types'

/** The latest few notices, for home pages. */
export default function NoticeList() {
  const query = useAll<Notice>('/notices/')
  const items = query.items.filter(item => item.status === 'published').slice(0, 4)
  return (
    <Card title="Notices" flush action={<ButtonLink to="/app/notices" variant="quiet">All notices</ButtonLink>}>
      <Load query={query} rows={2}>
        {() => items.length === 0 ? <p className="p-4 text-muted">No notices right now.</p> : <ul className="divide-y divide-line">{items.map(item => <li key={item.id} className="px-4 py-2"><Link to="/app/notices" className="text-ink hover:underline">{item.title}</Link><span className="block text-sm text-muted">{ago(item.publishedAt)}</span></li>)}</ul>}
      </Load>
    </Card>
  )
}
