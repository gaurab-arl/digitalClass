import { ResourcePage, type FormField } from '@/components/ResourcePage'
import { Status, type Column } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import { clock, day } from '@/lib/format'
import type { Exam } from '@/types'
import MyExams from './MyExams'

const statuses = [{ value: 'draft', label: 'Draft' }, { value: 'scheduled', label: 'Scheduled' }, { value: 'grading', label: 'Grading' }, { value: 'published', label: 'Results published' }]

const columns: Column<Exam>[] = [
  { header: 'Exam', cell: row => <><span className="block font-semibold text-ink">{row.subject}</span><span className="text-sm text-muted">{row.title}, {row.section}</span></> },
  { header: 'Date', cell: row => <><span className="block whitespace-nowrap">{day(row.date)}</span><span className="text-sm whitespace-nowrap text-muted">{clock(row.start)} to {clock(row.end)}</span></> },
  { header: 'Hall', wide: true, cell: row => row.room },
  { header: 'Marks', wide: true, align: 'right', cell: row => row.maxMarks },
  { header: 'Status', cell: row => <Status value={row.status} /> },
]

const fields: FormField[] = [
  { name: 'title', label: 'Exam name', required: true, initial: 'Final examination' },
  { name: 'subject', label: 'Subject', required: true },
  { name: 'section', label: 'Section', required: true },
  { name: 'semester', label: 'Semester', type: 'number', required: true },
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'room', label: 'Hall', required: true },
  { name: 'start', label: 'Starts', type: 'time', required: true, initial: '10:00' },
  { name: 'end', label: 'Ends', type: 'time', required: true, initial: '13:00' },
  { name: 'maxMarks', label: 'Full marks', type: 'number', required: true, initial: 75 },
  { name: 'status', label: 'Status', type: 'select', options: statuses, hint: 'Students can’t see drafts.' },
]

export default function ExamsPage() {
  const { user } = useAuth()
  if (user!.role === 'student' || user!.role === 'parent') return <MyExams />
  return (
    <ResourcePage<Exam>
      title="Exams" path="/exams/" noun="exam" columns={columns} fields={user!.role === 'admin' ? fields : undefined} nameOf={row => `${row.subject} exam`}
      filters={[{ name: 'status', label: 'Any status', options: statuses }]}
      exportColumns={['title', 'subject', 'section', 'date', 'start', 'end', 'room', 'maxMarks', 'status']}
    />
  )
}
