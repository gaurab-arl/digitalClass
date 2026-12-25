/**
 * Every page in the workspace: who can open it, where it sits in the menu, and
 * which component draws it. Routes and the sidebar are both built from this
 * list, so adding a page means adding one entry here.
 */
import { lazy, type ComponentType } from 'react'
import {
  Banknote, BookOpen, CalendarClock, GalleryVerticalEnd, MessagesSquare, Radar, Route, WandSparkles, BookOpenCheck, Building2, CalendarCheck, CalendarDays, ClipboardCheck, ClipboardList, FileBarChart, GraduationCap,
  HandHelping, House, Layers, LibraryBig, Megaphone, NotebookPen, Presentation, ScrollText, Settings, ShieldCheck, TicketCheck, TriangleAlert, Trophy, UserCheck,
  UserPlus, UserRound, Users, UsersRound, type LucideIcon,
} from 'lucide-react'
import type { Role } from '@/types'

export type AppPage = {
  path: string
  roles: Role[]
  element: ComponentType
  /** Pages without a menu entry are reached from other pages. */
  menu?: { label: string; group: string; icon: LucideIcon }
}

const everyone: Role[] = ['student', 'teacher', 'hod', 'parent', 'admin']
const family: Role[] = ['student', 'parent']

const page = (path: string, roles: Role[], load: () => Promise<{ default: ComponentType }>, label?: string, group = '', icon: LucideIcon = House): AppPage => ({
  path, roles, element: lazy(load), menu: label ? { label, group, icon } : undefined,
})

export const pages: AppPage[] = [
  page('', everyone, () => import('@/features/home/HomePage'), 'Home', '', House),
  page('classes', everyone, () => import('@/features/classroom/ClassesPage'), 'Classes', '', Presentation),
  page('classes/:classId/work/:workId', everyone, () => import('@/features/classroom/ClassworkPage')),
  page('classes/:classId/*', everyone, () => import('@/features/classroom/ClassPage')),
  page('to-do', family, () => import('@/features/classroom/TodoPage'), 'Coursework', '', ClipboardList),
  page('to-grade', ['teacher', 'hod'], () => import('@/features/classroom/ToGradePage'), 'To grade', '', ClipboardCheck),
  page('timetable', everyone, () => import('@/features/timetable/TimetablePage'), 'Timetable', '', CalendarDays),

  page('path', ['student'], () => import('@/features/path/PathPage'), 'Learning path', 'Study with AI', Route),
  page('notes', ['student'], () => import('@/features/notes/NotesPage'), 'Notes', 'Study with AI', NotebookPen),
  page('notes/:noteId', ['student'], () => import('@/features/notes/NotePage')),
  page('ask', ['student'], () => import('@/features/notes/AskPage'), 'Ask my notes', 'Study with AI', MessagesSquare),
  page('flashcards', ['student'], () => import('@/features/study/FlashcardsPage'), 'Flashcards', 'Study with AI', GalleryVerticalEnd),
  page('planner', ['student'], () => import('@/features/study/PlannerPage'), 'Planner', 'Study with AI', CalendarClock),

  page('assistant', ['teacher', 'hod'], () => import('@/features/assistant/AssistantPage'), 'Teaching assistant', 'AI tools', WandSparkles),
  page('insights', ['teacher', 'hod', 'admin'], () => import('@/features/insights/InsightsPage'), 'Student insights', 'AI tools', Radar),

  page('attendance', family, () => import('@/features/attendance/AttendancePage'), 'Attendance', 'Record', CalendarCheck),
  page('exams', family, () => import('@/features/assessment/ExamsPage'), 'Exams', 'Record', TicketCheck),
  page('results', family, () => import('@/features/assessment/ResultsPage'), 'Results', 'Record', Trophy),
  page('fees', family, () => import('@/features/fees/FeesPage'), 'Fees', 'Record', Banknote),
  page('my-teachers', family, () => import('@/features/people/MyTeachersPage'), 'Teachers', 'Record', UserRound),

  page('syllabus', ['hod', 'admin'], () => import('@/features/academics/SyllabusPage'), 'Syllabus and papers', 'Department', BookOpenCheck),
  page('faculty-load', ['hod', 'admin'], () => import('@/features/academics/FacultyLoadPage'), 'Faculty load', 'Department', UserCheck),
  page('attendance-watch', ['hod', 'admin'], () => import('@/features/attendance/AttendanceWatchPage'), 'Low attendance', 'Department', TriangleAlert),
  page('leave-requests', ['teacher', 'hod', 'admin'], () => import('@/features/attendance/LeaveRequestsPage'), 'Leave requests', 'People', CalendarCheck),

  page('students', ['teacher', 'hod', 'admin'], () => import('@/features/people/StudentsPage'), 'Students', 'People', GraduationCap),
  page('students/:studentId', ['teacher', 'hod', 'admin'], () => import('@/features/people/StudentPage')),
  page('teachers', ['hod', 'admin'], () => import('@/features/people/TeachersPage'), 'Teachers', 'People', Users),
  page('guardians', ['admin'], () => import('@/features/people/GuardiansPage'), 'Parents', 'People', UsersRound),
  page('accounts', ['admin'], () => import('@/features/people/AccountsPage'), 'Accounts', 'People', UserPlus),

  page('departments', ['admin'], () => import('@/features/academics/DepartmentsPage'), 'Departments', 'Academics', Building2),
  page('programs', ['admin'], () => import('@/features/academics/ProgramsPage'), 'Programs', 'Academics', Layers),
  page('subjects', ['hod', 'admin'], () => import('@/features/academics/SubjectsPage'), 'Subjects', 'Academics', LibraryBig),
  page('terms', ['admin'], () => import('@/features/academics/TermsPage'), 'Terms', 'Academics', BookOpen),
  page('exams', ['teacher', 'hod', 'admin'], () => import('@/features/assessment/ExamsPage'), 'Exams', 'Academics', TicketCheck),

  page('admissions', ['admin'], () => import('@/features/admissions/AdmissionsPage'), 'Admissions', 'Office', UserPlus),
  page('fee-accounts', ['admin'], () => import('@/features/fees/FeeAccountsPage'), 'Fee accounts', 'Office', Banknote),
  page('reports', ['hod', 'admin'], () => import('@/features/reports/ReportsPage'), 'Reports', 'Office', FileBarChart),

  page('notices', everyone, () => import('@/features/notices/NoticesPage'), 'Notices', 'More', Megaphone),
  page('help', everyone, () => import('@/features/helpdesk/HelpdeskPage'), 'Help desk', 'More', HandHelping),
  page('notifications', everyone, () => import('@/features/notices/NotificationsPage')),
  page('profile', everyone, () => import('@/features/settings/ProfilePage')),

  page('roles', ['admin'], () => import('@/features/settings/RolesPage'), 'Roles', 'System', ShieldCheck),
  page('activity', ['admin'], () => import('@/features/settings/ActivityPage'), 'Activity log', 'System', ScrollText),
  page('settings', ['admin'], () => import('@/features/settings/CollegeSettingsPage'), 'College settings', 'System', Settings),
]

export const menuFor = (role: Role) => pages.filter(item => item.menu && item.roles.includes(role))
