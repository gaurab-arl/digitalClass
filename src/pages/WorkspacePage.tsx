import type { ComponentType } from 'react'
import { useParams } from 'react-router-dom'
import { roleFromString } from '../data/platform'
import type { RoleId } from '../data/platform'
import StudentDashboard from './dashboard/student/StudentDashboard'
import TeacherDashboard from './dashboard/teacher/TeacherDashboard'
import HodDashboard from './dashboard/hod/HodDashboard'
import ParentDashboard from './dashboard/parent/ParentDashboard'
import AdminDashboard from './dashboard/admin/AdminDashboard'
import './dashboard/workspace.css'

const dashboardByRole: Record<RoleId, ComponentType<{ section?: string }>> = {
  student: StudentDashboard,
  teacher: TeacherDashboard,
  hod: HodDashboard,
  parent: ParentDashboard,
  admin: AdminDashboard,
}

export default function WorkspacePage() {
  const params = useParams()
  const role = roleFromString(params.role)
  const section = params['*'] ?? ''
  const Dashboard = dashboardByRole[role]
  return <Dashboard key={`${role}:${section}`} section={section} />
}
