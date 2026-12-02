import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from './AdminLayout'
import AdminDashboard from './AdminDashboard'
import StudentsSection from './sections/StudentsSection'
import TeachersSection from './sections/TeachersSection'
import ParentsSection from './sections/ParentsSection'
import DepartmentsSection from './sections/DepartmentsSection'
import AcademicsSection from './sections/AcademicsSection'
import AdmissionsSection from './sections/AdmissionsSection'
import AttendanceSection from './sections/AttendanceSection'
import TimetableSection from './sections/TimetableSection'
import ExaminationsSection from './sections/ExaminationsSection'
import FinanceSection from './sections/FinanceSection'
import AnnouncementsSection from './sections/AnnouncementsSection'
import NotificationsSection from './sections/NotificationsSection'
import ReportsSection from './sections/ReportsSection'
import UserManagementSection from './sections/UserManagementSection'
import RolesPermissionsSection from './sections/RolesPermissionsSection'
import SettingsSection from './sections/SettingsSection'

export default function AdminRoutes() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="students" element={<StudentsSection />} />
        <Route path="teachers" element={<TeachersSection />} />
        <Route path="parents" element={<ParentsSection />} />
        <Route path="departments" element={<DepartmentsSection />} />
        <Route path="academics" element={<AcademicsSection />} />
        <Route path="subjects" element={<AcademicsSection />} />
        <Route path="admissions" element={<AdmissionsSection />} />
        <Route path="attendance" element={<AttendanceSection />} />
        <Route path="timetable" element={<TimetableSection />} />
        <Route path="examinations" element={<ExaminationsSection />} />
        <Route path="finance" element={<FinanceSection />} />
        <Route path="announcements" element={<AnnouncementsSection />} />
        <Route path="notifications" element={<NotificationsSection />} />
        <Route path="reports" element={<ReportsSection />} />
        <Route path="users" element={<UserManagementSection />} />
        <Route path="roles" element={<RolesPermissionsSection />} />
        <Route path="settings" element={<SettingsSection />} />
        <Route path="*" element={<Navigate to="/app/admin" replace />} />
      </Route>
    </Routes>
  )
}
