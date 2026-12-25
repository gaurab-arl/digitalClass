import { ResourcePage } from '@/components/ResourcePage'
import { Button, Person, Status } from '@/components/ui'
import { programs } from '@/features/academics/choices'
import { day } from '@/lib/format'
import { useSend } from '@/lib/query'
import type { Admission } from '@/types'

const statuses = [{ value: 'review', label: 'To review' }, { value: 'approved', label: 'Approved' }, { value: 'rejected', label: 'Rejected' }, { value: 'enrolled', label: 'Enrolled' }]

export default function AdmissionsPage() {
  const { send, pending } = useSend()

  function actions(row: Admission) {
    const move = (status: Admission['status'], message: string) => void send('PATCH', `/admissions/${row.id}/`, { status }, message)
    if (row.status === 'review') {
      return (
        <>
          <Button size="sm" variant="secondary" disabled={pending} onClick={() => move('approved', `${row.fullName} was approved`)}>Approve</Button>
          <Button size="sm" variant="secondary" disabled={pending} onClick={() => move('rejected', `${row.fullName} was rejected`)}>Reject</Button>
        </>
      )
    }
    return row.status === 'approved' && <Button size="sm" variant="secondary" disabled={pending} onClick={() => move('enrolled', `${row.fullName} is enrolled`)}>Mark enrolled</Button>
  }

  return (
    <ResourcePage<Admission>
      title="Admissions" path="/admissions/" noun="application" nameOf={row => row.fullName} rowActions={actions}
      exportColumns={['fullName', 'email', 'program', 'appliedOn', 'score', 'status']}
      filters={[{ name: 'status', label: 'Any status', options: statuses }, { name: 'program', label: 'Any program', options: programs }]}
      fields={[
        { name: 'fullName', label: 'Applicant', required: true, full: true },
        { name: 'email', label: 'Email', type: 'email', required: true, full: true },
        { name: 'program', label: 'Program', type: 'select', options: programs },
        { name: 'score', label: 'Entrance score', type: 'number', required: true, hint: 'Out of 100.' },
      ]}
      columns={[
        { header: 'Applicant', cell: row => <Person name={row.fullName} detail={row.email} /> },
        { header: 'Program', wide: true, cell: row => row.program },
        { header: 'Applied', wide: true, cell: row => day(row.appliedOn) },
        { header: 'Score', align: 'right', cell: row => row.score },
        { header: 'Status', cell: row => <Status value={row.status} /> },
      ]}
    />
  )
}
