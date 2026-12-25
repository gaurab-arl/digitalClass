import { Printer } from 'lucide-react'
import { Bar, Button, Card, Empty, Load, PageHeader, Status, Table } from '@/components/ui'
import { useActiveStudent } from '@/features/auth/ActiveStudent'
import { useAuth } from '@/features/auth/AuthProvider'
import { day, firstName, money } from '@/lib/format'
import { useAll } from '@/lib/query'
import type { Fee } from '@/types'

export default function FeesPage() {
  const { user } = useAuth()
  const { studentId, name } = useActiveStudent()
  const query = useAll<Fee>(studentId && `/students/${studentId}/fees/`)
  return (
    <>
      <PageHeader title={user!.role === 'parent' ? `${firstName(name)}’s fees` : 'Fees'} description="Pay at the accounts desk or by bank transfer. Receipts are listed here once the payment is recorded.">
        <Button variant="secondary" className="no-print" onClick={() => window.print()}><Printer size={17} /> Print statement</Button>
      </PageHeader>
      <Load query={query}>
        {() => query.items.length === 0 ? <Empty title="No fees billed" /> : (
          <div className="grid gap-5">
            {query.items.map(fee => (
              <Card key={fee.id} title={fee.title} action={<Status value={fee.status} />}>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <p><span className="block text-2xl font-semibold text-ink">{money(fee.amount - fee.paid)}</span>{fee.amount > fee.paid ? `left to pay by ${day(fee.dueOn)}` : 'left to pay'}</p>
                  <p className="text-right">{money(fee.paid)} paid of {money(fee.amount)}</p>
                </div>
                <div className="mt-4"><Bar value={(100 * fee.paid) / fee.amount} label="Share paid" tone={fee.status === 'overdue' ? 'bad' : 'accent'} /></div>
                {fee.payments.length > 0 && (
                  <div className="-mx-4 mt-4 -mb-4 border-t border-line">
                    <Table caption="Receipts" rows={fee.payments} rowKey={row => row.id} columns={[
                      { header: 'Receipt', cell: row => <span className="font-semibold text-ink">{row.receiptNo}</span> },
                      { header: 'Date', cell: row => day(row.paidOn) },
                      { header: 'Method', wide: true, cell: row => row.method },
                      { header: 'Amount', align: 'right', cell: row => money(row.amount) },
                    ]} />
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </Load>
    </>
  )
}
