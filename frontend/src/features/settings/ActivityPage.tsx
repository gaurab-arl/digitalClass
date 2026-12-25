import { ResourcePage } from '@/components/ResourcePage'
import { day, time } from '@/lib/format'
import type { AuditLog } from '@/types'

export default function ActivityPage() {
  return (
    <ResourcePage<AuditLog>
      title="Activity log" description="Important changes and who made them." path="/audit-logs/" noun="activity" nameOf={row => row.action}
      exportColumns={['createdAt', 'actor', 'action', 'target']}
      columns={[
        { header: 'When', cell: row => <span className="whitespace-nowrap">{day(row.createdAt)}, {time(row.createdAt)}</span> },
        { header: 'Who', cell: row => <span className="font-semibold text-ink">{row.actor}</span> },
        { header: 'Action', cell: row => row.action },
        { header: 'Record', cell: row => row.target },
      ]}
    />
  )
}
