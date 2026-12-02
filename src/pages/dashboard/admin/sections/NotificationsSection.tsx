import { useState } from 'react'
import { INITIAL_NOTIFICATIONS, type NotificationItem } from '../../../../data/dashboardData'
import { DataTable, PageHeader } from '../components'

export default function NotificationsSection() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS)

  function markAllRead() {
    setNotifications(prev => prev.map(n => ({ ...n, deliveryStatus: 'Delivered' })))
  }

  return (
    <section className="page-stack">
      <PageHeader
        title="Notifications"
        subtitle="System, admissions, finance, and academic delivery alerts."
        actions={<button type="button" className="plain-button" onClick={markAllRead}>Mark all read</button>}
      />
      <div className="surface-card">
        <DataTable
          rows={notifications}
          getRowKey={row => row.id}
          columns={[
            { key: 'cat', header: 'Category', render: r => r.category },
            { key: 'title', header: 'Alert', render: r => <><strong>{r.title}</strong><div><small>{r.detail}</small></div></> },
            { key: 'time', header: 'Time', render: r => r.timestamp },
            { key: 'status', header: 'Delivery', render: r => r.deliveryStatus },
          ]}
        />
      </div>
    </section>
  )
}
