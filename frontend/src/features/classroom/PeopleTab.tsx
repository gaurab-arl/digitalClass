import { useState } from 'react'
import { Link } from 'react-router-dom'
import { UserMinus } from 'lucide-react'
import { Badge, Card, Confirm, Empty, IconButton, Load, Person } from '@/components/ui'
import { useGet, useSend } from '@/lib/query'
import { plural } from '@/lib/format'
import type { Teacher } from '@/types'
import type { ClassTabProps } from './ClassPage'

type Member = { id: string; fullName: string; rollNo: string | null; email: string | null; attendanceRate: number | null }

export default function PeopleTab({ room, canManage }: ClassTabProps) {
  const query = useGet<{ teacher: Teacher; students: Member[] }>(`/classes/${room.id}/people/`)
  const [removing, setRemoving] = useState<Member | null>(null)
  const { send, pending } = useSend()
  return (
    <Load query={query}>
      {({ teacher, students }) => (
        <div className="grid gap-5">
          <Card title="Teacher">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Person name={teacher.fullName} detail={teacher.designation} />
              <span className="text-sm">{teacher.office}. {teacher.officeHours}. <a href={`mailto:${teacher.email}`} className="font-semibold text-accent hover:underline">{teacher.email}</a></span>
            </div>
          </Card>
          <Card title={plural(students.length, 'student')} flush>
            {students.length === 0 ? <Empty title="No students yet">Share the class code so students can join.</Empty> : (
              <ul className="grid sm:grid-cols-2">
                {students.map(student => (
                  <li key={student.id} className="flex items-center gap-2 border-t border-line px-4 py-2.5">
                    <span className="min-w-0 flex-1">{student.rollNo ? <Link to={`/app/students/${student.id}`} className="hover:underline"><Person name={student.fullName} detail={student.rollNo} /></Link> : <Person name={student.fullName} />}</span>
                    {student.attendanceRate !== null && <Badge tone={student.attendanceRate < 75 ? 'bad' : 'neutral'}>{student.attendanceRate}% present</Badge>}
                    {canManage && <IconButton label={`Remove ${student.fullName}`} onClick={() => setRemoving(student)}><UserMinus size={17} /></IconButton>}
                  </li>
                ))}
              </ul>
            )}
          </Card>
          {removing && <Confirm title={`Remove ${removing.fullName}?`} message="They lose access to this class, and the work they turned in here is deleted." action="Remove student" pending={pending} onClose={() => setRemoving(null)} onConfirm={async () => { await send('DELETE', `/classes/${room.id}/people/${removing.id}/`, undefined, `${removing.fullName} was removed`); setRemoving(null) }} />}
        </div>
      )}
    </Load>
  )
}
