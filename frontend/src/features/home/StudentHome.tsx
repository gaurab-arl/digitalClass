import { ButtonLink } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import NoticeList from '@/features/notices/NoticeList'
import { plural } from '@/lib/format'
import { useAll } from '@/lib/query'
import type { Slot, TodoItem } from '@/types'
import AttendancePanel from './AttendancePanel'
import CourseworkPanel from './CourseworkPanel'
import ExamsPanel from './ExamsPanel'
import HomeHeader, { HomeColumns } from './HomeHeader'
import Schedule from './Schedule'
import StudyPanel from './StudyPanel'

export default function StudentHome() {
  const { user } = useAuth()
  const id = user!.profileId!
  const todo = useAll<TodoItem>(`/students/${id}/todo/`)
  const slots = useAll<Slot>('/timetable/', { student: id })
  const count = (status: string) => todo.items.filter(item => item.submission.status === status).length
  const today = slots.items.filter(slot => slot.day === new Date().getDay()).length
  const summary = todo.data && slots.data ? `${plural(today, 'class', 'classes')} today. ${plural(count('assigned'), 'piece', 'pieces')} of work due${count('missing') ? `, ${count('missing')} late` : ''}.` : 'Loading your day.'

  return (
    <>
      <HomeHeader summary={summary}><ButtonLink to="/app/notes" variant="secondary">Notes</ButtonLink><ButtonLink to="/app/classes?join=1" variant="secondary">Join a class</ButtonLink></HomeHeader>
      <HomeColumns
        main={<><Schedule studentId={id} /><CourseworkPanel studentId={id} /><StudyPanel studentId={id} /></>}
        side={<><AttendancePanel studentId={id} /><ExamsPanel studentId={id} /><NoticeList /></>}
      />
    </>
  )
}
