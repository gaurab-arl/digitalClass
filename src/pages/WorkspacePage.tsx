import { useNavigate, useParams } from 'react-router-dom'
import { roleFromString } from '../data/platform'
import AdminDashboard from './dashboard/admin/AdminDashboard'
import StudentDashboard from './dashboard/student/StudentDashboard'
import ParentDashboard from './dashboard/parent/ParentDashboard'
import HodRoutes from './dashboard/hod/routes/HodRoutes'
import TeacherRoutes from './dashboard/teacher/routes/TeacherRoutes'

export default function WorkspacePage() {
  const { role: roleParam, '*': splat = '' } = useParams()
  const role = roleFromString(roleParam)
  const navigate = useNavigate()
  const section = splat.replace(/^\/+|\/+$/g, '')

  if (role === 'admin') return <AdminDashboard section={section} />
  if (role === 'student') return <StudentDashboard section={section} />
  if (role === 'parent') return <ParentDashboard />
  if (role === 'hod') {
    return (
      <HodRoutes
        section={section}
        onNavigate={next => navigate(next ? `/app/hod/${next}` : '/app/hod')}
      />
    )
  }
  return (
    <TeacherRoutes
      section={section}
      onNavigate={next => navigate(next ? `/app/teacher/${next}` : '/app/teacher')}
    />
  )
}
