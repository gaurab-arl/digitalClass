import { useState } from 'react'
import { Pencil, Pin, Plus, Trash2 } from 'lucide-react'
import { RecordForm } from '@/components/ResourcePage'
import { Badge, Button, Card, Confirm, Empty, IconButton, Load, Modal, PageHeader, Status } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import { day, words } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { Notice } from '@/types'

export default function NoticesPage() {
  const { user } = useAuth()
  const canPublish = user!.role === 'admin' || user!.role === 'hod'
  const query = useAll<Notice>('/notices/')
  const [editing, setEditing] = useState<Notice | 'new' | null>(null)
  const [deleting, setDeleting] = useState<Notice | null>(null)
  const { send, pending, error } = useSend()
  const patch = (item: Notice, values: Partial<Notice>, message?: string) => void send('PATCH', `/notices/${item.id}/`, values, message)

  return (
    <>
      <PageHeader title="Notices">{canPublish && <Button onClick={() => setEditing('new')}><Plus size={18} /> Write notice</Button>}</PageHeader>
      <Load query={query}>
        {() => query.items.length === 0 ? <Empty title="No notices" /> : (
          <div className="grid max-w-4xl gap-4">
            {query.items.map(item => (
              <Card key={item.id}>
                <div className="flex items-start gap-3">
                  <h2 className="mr-auto text-base">{item.title}</h2>
                  {item.pinned && <Badge tone="accent">Pinned</Badge>}
                  {item.status === 'draft' && <Status value="draft" />}
                </div>
                <p className="mt-2 max-w-[70ch] whitespace-pre-line text-ink">{item.body}</p>
                <footer className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
                  <span className="mr-auto">{item.authorName}, {day(item.publishedAt)}{canPublish && `. For ${item.audience}`}</span>
                  {canPublish && (
                    <>
                      {item.status === 'draft' && <Button size="sm" disabled={pending} onClick={() => patch(item, { status: 'published' }, 'Notice published')}>Publish</Button>}
                      <IconButton label={item.pinned ? 'Unpin' : 'Pin to top'} onClick={() => patch(item, { pinned: !item.pinned })}><Pin size={17} /></IconButton>
                      <IconButton label={`Edit ${item.title}`} onClick={() => setEditing(item)}><Pencil size={17} /></IconButton>
                      <IconButton label={`Delete ${item.title}`} onClick={() => setDeleting(item)}><Trash2 size={17} /></IconButton>
                    </>
                  )}
                </footer>
              </Card>
            ))}
          </div>
        )}
      </Load>
      {editing && (
        <Modal title={editing === 'new' ? 'Write a notice' : 'Edit notice'} onClose={() => setEditing(null)} wide>
          <RecordForm initial={editing === 'new' ? undefined : editing} submitLabel="Save notice" pending={pending} errors={error?.fields} onCancel={() => setEditing(null)}
            fields={[
              { name: 'title', label: 'Title', required: true, full: true },
              { name: 'body', label: 'Message', type: 'textarea', required: true },
              { name: 'audience', label: 'Who sees it', type: 'select', options: ['everyone', 'students', 'teachers', 'parents'].map(value => ({ value, label: words(value) })) },
              { name: 'status', label: 'Save as', type: 'select', options: [{ value: 'published', label: 'Published now' }, { value: 'draft', label: 'Draft' }] },
            ]}
            onSubmit={async values => {
              const isNew = editing === 'new'
              const saved = await send(isNew ? 'POST' : 'PATCH', isNew ? '/notices/' : `/notices/${editing.id}/`, isNew ? { ...values, pinned: false } : values, values.status === 'draft' ? 'Draft saved' : 'Notice published')
              if (saved) setEditing(null)
            }} />
        </Modal>
      )}
      {deleting && <Confirm title="Delete this notice?" message="It disappears for everyone." action="Delete notice" pending={pending} onClose={() => setDeleting(null)} onConfirm={async () => { await send('DELETE', `/notices/${deleting.id}/`, undefined, 'Notice deleted'); setDeleting(null) }} />}
    </>
  )
}
