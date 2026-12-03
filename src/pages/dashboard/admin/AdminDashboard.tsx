import type { ReactElement } from 'react'
import AcademicsSection from './sections/AcademicsSection'
import AdmissionsSection from './sections/AdmissionsSection'
import AnnouncementsSection from './sections/AnnouncementsSection'
import AttendanceSection from './sections/AttendanceSection'
import DepartmentsSection from './sections/DepartmentsSection'
import ExaminationsSection from './sections/ExaminationsSection'
import FinanceSection from './sections/FinanceSection'
import NotificationsSection from './sections/NotificationsSection'
import OverviewSection from './sections/OverviewSection'
import ParentsSection from './sections/ParentsSection'
import ReportsSection from './sections/ReportsSection'
import RolesPermissionsSection from './sections/RolesPermissionsSection'
import SettingsSection from './sections/SettingsSection'
import StudentsSection from './sections/StudentsSection'
import TeachersSection from './sections/TeachersSection'
import TimetableSection from './sections/TimetableSection'
import UserManagementSection from './sections/UserManagementSection'
import { boardFor } from '../shared/boards'
import { MissingSection, RoleBoard } from '../../../common/components/RoleBoard'
import './admin.css'

const pages: Record<string, () => ReactElement> = {
  users: UserManagementSection,
  students: StudentsSection,
  teachers: TeachersSection,
  parents: ParentsSection,
  departments: DepartmentsSection,
  academics: AcademicsSection,
  subjects: AcademicsSection,
  admissions: AdmissionsSection,
  attendance: AttendanceSection,
  timetable: TimetableSection,
  examinations: ExaminationsSection,
  finance: FinanceSection,
  announcements: AnnouncementsSection,
  notifications: NotificationsSection,
  reports: ReportsSection,
  roles: RolesPermissionsSection,
  settings: SettingsSection,
}

export default function AdminDashboard({ section = '' }: { section?: string }) {
  if (!section) {
    return (
      <div className="admin-workspace-container">
        <OverviewSection />
      </div>
    )
  }

  const Page = pages[section]
  if (Page) {
    return (
      <div className="admin-workspace-container">
        <Page />
      </div>
    )
  }

  const extra = boardFor('admin', section)
  if (extra) return <RoleBoard spec={extra} />

  if (section === 'search') {
    return (
      <RoleBoard
        spec={{
          eyebrow: 'ADMINISTRATOR · SEARCH',
          title: 'Search',
          subtitle: 'Jump into the directories from a match in the sample school.',
          rows: [
            { title: 'Aarav Aryal', detail: 'Student · Semester VI · Computer Science', meta: 'People', status: 'Active' },
            { title: 'Dr. Maya Shrestha', detail: 'Teacher · Data Structures', meta: 'People', status: 'Active' },
            { title: 'Fall 2026', detail: 'Current academic term', meta: 'Setup', status: 'Active' },
          ],
          asideTitle: 'Search stays inside the admin workspace.',
          asideBody: 'Open students, teachers, or settings from the sidebar for the full directory.',
          asideAction: { label: 'Open students', to: '/app/admin/students' },
        }}
      />
    )
  }

  return <MissingSection role="admin" />
}
