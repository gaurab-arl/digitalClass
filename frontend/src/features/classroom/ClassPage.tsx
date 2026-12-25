import { useState } from 'react'
import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { Copy } from 'lucide-react'
import { Button, Confirm, LinkTabs, Load, useToast } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import { DAYS, clock } from '@/lib/format'
import { useGet, useSend } from '@/lib/query'
import type { Classroom } from '@/types'
import AttendanceTab from './AttendanceTab'
import ClassworkTab from './ClassworkTab'
import MarksTab from './MarksTab'
import PeopleTab from './PeopleTab'
import StreamTab from './StreamTab'
import SyllabusTab from './SyllabusTab'

export type ClassTabProps = { room: Classroom; canManage: boolean }

/** The class teacher and administrators can change a class. Everyone else reads it. */
export function useCanManage(room: Classroom | undefined) {
  const { user } = useAuth()
  return Boolean(room && (user!.role === 'admin' || (user!.role !== 'student' && user!.role !== 'parent' && room.teacherId === user!.profileId)))
}

function Header({ room, canManage }: ClassTabProps) {
  const toast = useToast()
  const { send, pending } = useSend()
  const [confirming, setConfirming] = useState(false)
  const times = room.meetings.map(meeting => `${DAYS[meeting.day].slice(0, 3)} ${clock(meeting.start)}`).join(', ')

  return (
    <header className="mb-4">
      <Link to="/app/classes" className="text-sm text-accent hover:underline">Classes</Link>
      <div className="mt-1 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl">{room.name}{room.archived && <span className="ml-2 text-base font-normal text-muted">Archived</span>}</h1>
          <p className="mt-0.5 text-muted">{room.subjectCode}, section {room.section}. {room.teacherName}. {times ? `${times}, ${room.room}` : 'Meeting times are not set yet'}.</p>
        </div>
        {canManage && (
          <span className="flex flex-wrap gap-2">
            {room.joinCode && <Button variant="secondary" onClick={() => void navigator.clipboard.writeText(room.joinCode!).then(() => toast('Class code copied'), () => toast(`The class code is ${room.joinCode}`))}><Copy size={15} /> Class code {room.joinCode}</Button>}
            <Button variant="secondary" disabled={pending} onClick={() => (room.archived ? void send('PATCH', `/classes/${room.id}/`, { archived: false }, 'Class restored') : setConfirming(true))}>{room.archived ? 'Restore' : 'Archive'}</Button>
          </span>
        )}
      </div>
      {confirming && <Confirm title="Archive this class?" message="Students can still read it, but no one can post or turn in work. You can restore it at any time." action="Archive class" pending={pending} onClose={() => setConfirming(false)} onConfirm={async () => { await send('PATCH', `/classes/${room.id}/`, { archived: true }, 'Class archived'); setConfirming(false) }} />}
    </header>
  )
}

export default function ClassPage() {
  const { classId } = useParams()
  const query = useGet<Classroom>(`/classes/${classId}/`)
  const canManage = useCanManage(query.data)
  const base = `/app/classes/${classId}`

  return (
    <Load query={query}>
      {room => {
        const props = { room, canManage: canManage && !room.archived }
        return (
          <>
            <Header room={room} canManage={canManage} />
            <LinkTabs label="Class sections" items={[
              { to: base, label: 'Stream' }, { to: `${base}/classwork`, label: 'Classwork' }, { to: `${base}/syllabus`, label: 'Syllabus' }, { to: `${base}/people`, label: 'People' },
              ...(canManage ? [{ to: `${base}/marks`, label: 'Marks' }, { to: `${base}/attendance`, label: 'Attendance' }] : []),
            ]} />
            <Routes>
              <Route index element={<StreamTab {...props} />} />
              <Route path="classwork" element={<ClassworkTab {...props} />} />
              <Route path="syllabus" element={<SyllabusTab {...props} />} />
              <Route path="people" element={<PeopleTab {...props} />} />
              {canManage && <Route path="marks" element={<MarksTab {...props} />} />}
              {canManage && <Route path="attendance" element={<AttendanceTab {...props} />} />}
              <Route path="*" element={<Navigate to={base} replace />} />
            </Routes>
          </>
        )
      }}
    </Load>
  )
}
