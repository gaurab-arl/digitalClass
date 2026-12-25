import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bar, Button, Confirm, Empty, Load, PageHeader, Status, Table } from '@/components/ui'
import { useAll, useSend } from '@/lib/query'
import type { SyllabusItem } from '@/types'

export default function SyllabusPage() {
  const query = useAll<SyllabusItem>('/syllabus/')
  const [approving, setApproving] = useState<SyllabusItem | null>(null)
  const { send, pending } = useSend()
  return (
    <>
      <PageHeader title="Syllabus and papers" description="See how much each class has covered before you approve its exam paper." />
      <Load query={query}>
        {() => query.items.length === 0 ? <Empty title="No classes yet" /> : (
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <Table caption="Syllabus coverage" rows={query.items} rowKey={row => row.id} columns={[
              { header: 'Class', cell: row => <><Link to={`/app/classes/${row.classId}/syllabus`} className="block font-semibold text-ink hover:underline">{row.subject}</Link><span className="text-sm text-muted">{row.section}, {row.teacherName}</span></> },
              { header: 'Topics taught', cell: row => <div className="min-w-32"><p className="mb-1.5">{row.topicsDone} of {row.topicsTotal}</p><Bar value={row.topicsTotal ? (100 * row.topicsDone) / row.topicsTotal : 0} label={`${row.subject} coverage`} /></div> },
              { header: 'Exam paper', align: 'right', cell: row => (row.paperApproved ? <Status value="approved" /> : <Button size="sm" variant="secondary" onClick={() => setApproving(row)}>Approve paper</Button>) },
            ]} />
          </div>
        )}
      </Load>
      {approving && (
        <Confirm title={`Approve the ${approving.subject} paper?`} message={`${approving.topicsDone} of ${approving.topicsTotal} topics have been taught. The examination cell can print the paper once you approve it.`} action="Approve paper" tone="primary" pending={pending} onClose={() => setApproving(null)}
          onConfirm={async () => { await send('POST', `/syllabus/${approving.id}/approve-paper/`, undefined, 'Paper approved'); setApproving(null) }} />
      )}
    </>
  )
}
