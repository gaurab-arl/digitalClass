import { useState } from 'react'
import { INITIAL_ANNOUNCEMENTS, type AnnouncementItem } from '../../../../data/dashboardData'
import { DataTable, PageHeader } from '../components'

export default function AnnouncementsSection() {
  const [items, setItems] = useState<AnnouncementItem[]>(INITIAL_ANNOUNCEMENTS)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [audience, setAudience] = useState('All Students & Faculty')

  function handlePublish(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || !body.trim()) return
    setItems(prev => [
      {
        id: `ANC-${Date.now()}`,
        title: title.trim(),
        body: body.trim(),
        audience,
        publishDate: 'Dec 02, 2026',
        status: 'Published',
      },
      ...prev,
    ])
    setTitle(''); setBody('')
  }

  return (
    <section className="page-stack">
      <PageHeader title="Announcements" subtitle="Publish or schedule campus notices targeted by role or department." />
      <form className="surface-card admin-form-grid" onSubmit={handlePublish}>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Announcement title" />
        <input value={body} onChange={e => setBody(e.target.value)} placeholder="Message details" />
        <select value={audience} onChange={e => setAudience(e.target.value)}>
          <option value="All Students & Faculty">All Students & Faculty</option>
          <option value="Students & Parents">Students & Parents</option>
          <option value="Faculty & HODs">Faculty & HODs</option>
        </select>
        <button type="submit" className="primary-button">Publish notice</button>
      </form>
      <div className="surface-card">
        <DataTable
          rows={items}
          getRowKey={row => row.id}
          columns={[
            { key: 'title', header: 'Notice', render: r => <><strong>{r.title}</strong><div><small>{r.body}</small></div></> },
            { key: 'audience', header: 'Target Audience', render: r => r.audience },
            { key: 'date', header: 'Date', render: r => r.publishDate },
            { key: 'status', header: 'Status', render: r => r.status },
          ]}
        />
      </div>
    </section>
  )
}
