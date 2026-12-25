import { RecordForm, type FormField } from '@/components/ResourcePage'
import { Button, Modal, Skeleton } from '@/components/ui'
import { DAYS } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { Classroom, Slot } from '@/types'

export default function SlotForm({ slot, onClose }: { slot: Slot | 'new'; onClose: () => void }) {
  const isNew = slot === 'new'
  const classes = useAll<Classroom>('/classes/')
  const { send, pending, error } = useSend()
  const classField: FormField = { name: 'classId', label: 'Class', type: 'select', full: true, required: true, options: classes.items.filter(item => !item.archived).map(item => ({ value: item.id, label: `${item.name}, ${item.section}` })) }
  const fields: FormField[] = [
    ...(isNew ? [classField] : []),
    { name: 'day', label: 'Day', type: 'select', options: DAYS.map((label, index) => ({ value: String(index), label })) },
    { name: 'room', label: 'Room', required: true },
    { name: 'start', label: 'Starts', type: 'time', required: true, initial: '09:00' },
    { name: 'end', label: 'Ends', type: 'time', required: true, initial: '10:30' },
  ]

  async function remove() {
    if (isNew) return
    if ((await send('DELETE', `/timetable/${slot.id}/`, undefined, 'Period removed')) !== undefined) onClose()
  }

  return (
    <Modal title={isNew ? 'Add period' : `Edit ${slot.subject}`} onClose={onClose}>
      {isNew && !classes.data ? <Skeleton rows={2} /> : (
        <RecordForm fields={fields} initial={isNew ? undefined : slot} submitLabel={isNew ? 'Add period' : 'Save changes'} pending={pending} errors={error?.fields} onCancel={onClose} onSubmit={async values => {
          const saved = await send(isNew ? 'POST' : 'PATCH', isNew ? '/timetable/' : `/timetable/${slot.id}/`, { ...values, day: Number(values.day) }, isNew ? 'Period added' : 'Changes saved')
          if (saved) onClose()
        }} />
      )}
      {!isNew && <Button variant="danger" size="sm" className="mt-2" disabled={pending} onClick={() => void remove()}>Remove this period</Button>}
    </Modal>
  )
}
