import { useState } from 'react'
import { RecordForm, ResourcePage, options } from '@/components/ResourcePage'
import { Button, Modal, Status } from '@/components/ui'
import { day, money } from '@/lib/format'
import { useSend } from '@/lib/query'
import type { Fee } from '@/types'

const statuses = [{ value: 'overdue', label: 'Overdue' }, { value: 'due', label: 'Due' }, { value: 'partial', label: 'Partly paid' }, { value: 'paid', label: 'Paid' }]

export default function FeeAccountsPage() {
  const [paying, setPaying] = useState<Fee | null>(null)
  const { send, pending, error, reset } = useSend()
  const close = () => { setPaying(null); reset() }
  return (
    <>
      <ResourcePage<Fee>
        title="Fee accounts" path="/fees/" noun="fee" nameOf={row => row.studentName}
        exportColumns={['studentName', 'title', 'amount', 'paid', 'dueOn', 'status']}
        filters={[{ name: 'status', label: 'Any status', options: statuses }]}
        columns={[
          { header: 'Student', cell: row => <><span className="block font-semibold text-ink">{row.studentName}</span><span className="text-sm text-muted">{row.title}</span></> },
          { header: 'Billed', align: 'right', wide: true, cell: row => money(row.amount) },
          { header: 'Balance', align: 'right', cell: row => <span className="font-semibold text-ink">{money(row.amount - row.paid)}</span> },
          { header: 'Due', wide: true, cell: row => day(row.dueOn) },
          { header: 'Status', cell: row => <Status value={row.status} /> },
        ]}
        rowActions={row => row.paid < row.amount && <Button size="sm" variant="secondary" onClick={() => setPaying(row)}>Record payment</Button>}
      />
      {paying && (
        <Modal title={`Payment from ${paying.studentName}`} onClose={close}>
          <p className="mb-4">{money(paying.amount - paying.paid)} is outstanding for {paying.title.toLowerCase()}.</p>
          <RecordForm submitLabel="Record payment" pending={pending} errors={error?.fields} onCancel={close}
            fields={[
              { name: 'amount', label: 'Amount in rupees', type: 'number', required: true, initial: paying.amount - paying.paid },
              { name: 'method', label: 'Method', type: 'select', options: options('Cash', 'Bank transfer', 'eSewa', 'Khalti', 'Cheque') },
            ]}
            onSubmit={async values => { if (await send('POST', `/fees/${paying.id}/payments/`, values, 'Payment recorded')) close() }} />
        </Modal>
      )}
    </>
  )
}
