import {
  Activity, AlarmClock, Album, Bell, BookCopy, BookOpen, BrainCircuit, BriefcaseBusiness,
  CalendarDays, ChartNoAxesCombined, CheckSquare, ClipboardCheck, ClipboardList, FileBarChart,
  FileClock, FileText, GraduationCap, LayoutDashboard, LibraryBig, Mail, MessageSquareWarning,
  NotebookPen, Presentation, School, Settings, ShieldCheck, Sparkles, Users, UserRound,
  UserRoundCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type RoleId = 'student' | 'teacher' | 'hod' | 'parent' | 'admin'
export type NavigationItem = { label: string; path: string; group: string; icon: LucideIcon }

export const roleOptions: { id: RoleId; label: string; description: string }[] = [
  { id: 'student', label: 'Student', description: 'Classes, assignments and your academic progress.' },
  { id: 'teacher', label: 'Teacher', description: 'Classroom tools, assessments and student support.' },
  { id: 'hod', label: 'Head of Department', description: 'Department operations and academic oversight.' },
  { id: 'parent', label: 'Parent', description: 'A clear view of your child’s school life.' },
  { id: 'admin', label: 'Administrator', description: 'Manage the people and systems behind your school.' },
]
export const demoProfileNames: Record<RoleId, string> = {
  student: 'Gaurab Aryal',
  teacher: 'Maya Shrestha',
  hod: 'Arjun Rai',
  parent: 'Samira Aryal',
  admin: 'Nisha Karki',
}

const item = (label: string, path: string, group: string, icon: LucideIcon): NavigationItem =>
  ({ label, path, group, icon })

export const roleNavigation: Record<RoleId, NavigationItem[]> = {
  student: [
    item('Overview', '', 'Workspace', LayoutDashboard),
    item('My classes', 'classes', 'Learning', School), item('Subjects', 'subjects', 'Learning', BookOpen),
    item('Notes', 'notes', 'Learning', NotebookPen), item('Assignments', 'assignments', 'Learning', ClipboardList),
    item('Tests', 'tests', 'Learning', ClipboardCheck), item('Quizzes', 'quizzes', 'Learning', CheckSquare),
    item('Results', 'results', 'Learning', ChartNoAxesCombined), item('Attendance', 'attendance', 'Learning', CalendarDays),
    item('Examinations', 'examinations', 'Learning', FileClock), item('Back subjects', 'back-subjects', 'Learning', BookCopy),
    item('AI assistant', 'ai/assistant', 'AI study space', Sparkles), item('Learning roadmap', 'ai/roadmap', 'AI study space', Activity),
    item('Study planner', 'ai/planner', 'AI study space', CalendarDays), item('Quiz generator', 'ai/quiz-generator', 'AI study space', BrainCircuit),
    item('Exam preparation', 'ai/exam-preparation', 'AI study space', AlarmClock), item('Performance analysis', 'ai/performance', 'AI study space', ChartNoAxesCombined),
    item('Notes & flashcards', 'ai/notes', 'AI study space', Album), item('Resources', 'resources', 'Community', LibraryBig),
    item('Complaints', 'complaints', 'Community', MessageSquareWarning), item('Feedback', 'feedback', 'Community', MessageSquareWarning),
    item('Notifications', 'notifications', 'Community', Bell), item('Profile', 'profile', 'Account', UserRound),
  ],
  teacher: [
    item('Overview', '', 'Workspace', LayoutDashboard),
    item('My classes', 'classes', 'Teaching', School), item('My subjects', 'subjects', 'Teaching', BookOpen),
    item('Students', 'students', 'Teaching', Users), item('Notes', 'notes', 'Teaching', NotebookPen),
    item('Assignments', 'assignments', 'Teaching', ClipboardList), item('Tests', 'tests', 'Teaching', ClipboardCheck),
    item('Quizzes', 'quizzes', 'Teaching', CheckSquare), item('Attendance', 'attendance', 'Teaching', CalendarDays),
    item('Results', 'results', 'Teaching', ChartNoAxesCombined), item('AI teaching tools', 'ai/tools', 'Teaching tools', BrainCircuit),
    item('Messages', 'messages', 'Communication', Mail), item('Announcements', 'announcements', 'Communication', Bell),
    item('Profile & CV', 'profile', 'Account', UserRound),
  ],
  hod: [
    item('Overview', '', 'Workspace', LayoutDashboard), item('Department', 'department', 'Department', School),
    item('Students', 'students', 'Department', Users), item('Teachers', 'teachers', 'Department', UserRoundCheck),
    item('Subjects', 'subjects', 'Academic operations', BookOpen), item('Teacher assignment', 'teacher-assignment', 'Academic operations', BriefcaseBusiness),
    item('Examination', 'examinations', 'Academic operations', ClipboardCheck), item('Routine', 'routine', 'Academic operations', CalendarDays),
    item('Workshops', 'workshops', 'Academic operations', Presentation), item('Academic analytics', 'analytics', 'Reports', ChartNoAxesCombined),
    item('Reports', 'reports', 'Reports', FileBarChart), item('Announcements', 'announcements', 'Communication', Bell),
    item('Profile', 'profile', 'Account', UserRound),
  ],
  parent: [
    item('Overview', '', 'Workspace', LayoutDashboard), item('Student overview', 'student-overview', 'My child', GraduationCap),
    item('Subjects', 'subjects', 'My child', BookOpen), item('Teachers', 'teachers', 'My child', UserRoundCheck),
    item('Attendance', 'attendance', 'My child', CalendarDays), item('Assignments', 'assignments', 'My child', ClipboardList),
    item('Tests', 'tests', 'My child', ClipboardCheck), item('Examinations', 'examinations', 'My child', FileClock),
    item('Results', 'results', 'My child', ChartNoAxesCombined), item('AI academic summary', 'ai/summary', 'Insights', BrainCircuit),
    item('Notifications', 'notifications', 'Communication', Bell), item('Profile', 'profile', 'Account', UserRound),
  ],
  admin: [
    item('Overview', '', 'Workspace', LayoutDashboard), item('Users', 'users', 'People', Users),
    item('Students', 'students', 'People', GraduationCap), item('Teachers', 'teachers', 'People', UserRoundCheck),
    item('Parents', 'parents', 'People', UserRound), item('HODs', 'hods', 'People', ShieldCheck),
    item('Departments', 'departments', 'Academic setup', School), item('Semesters', 'semesters', 'Academic setup', CalendarDays),
    item('Subjects', 'subjects', 'Academic setup', BookOpen), item('Academic structure', 'academic-structure', 'Academic setup', LibraryBig),
    item('Complaints', 'complaints', 'Engagement', MessageSquareWarning), item('Feedback', 'feedback', 'Engagement', MessageSquareWarning),
    item('Notifications', 'notifications', 'Engagement', Bell), item('AI management', 'ai/management', 'System', BrainCircuit),
    item('Reports', 'reports', 'System', FileBarChart), item('System settings', 'settings', 'System', Settings),
    item('Audit logs', 'audit-logs', 'System', FileText),
  ],
}

export type DataRow = { name: string; detail: string; date: string; status: string }
export const pageRows: Record<string, DataRow[]> = {
  classes: [
    { name: 'Data Structures · VI A', detail: 'Computer Science · Dr. Maya Shrestha · 36 students', date: 'Mon, Wed · Room 301', status: 'Active' },
    { name: 'Artificial Intelligence · VI B', detail: 'Computer Science · Prof. Arjun Rai · 32 students', date: 'Tue, Thu · Room 204', status: 'Active' },
    { name: 'Web Development · VI A', detail: 'Computer Science · Ms. Nisha Karki · 28 students', date: 'Mon, Fri · Lab 2', status: 'Active' },
  ],
  subjects: [
    { name: 'Data Structures and Algorithms', detail: 'CSC 306 · 4 credits · Dr. Maya Shrestha', date: 'Semester VI', status: 'In progress' },
    { name: 'Artificial Intelligence', detail: 'CSC 320 · 3 credits · Prof. Arjun Rai', date: 'Semester VI', status: 'In progress' },
    { name: 'Web Development', detail: 'CSC 308 · 3 credits · Ms. Nisha Karki', date: 'Semester VI', status: 'In progress' },
  ],
  assignments: [
    { name: 'Data Structures Quiz', detail: 'Computer Science · Short-answer and coding questions', date: 'Nov 24, 10:00 AM', status: 'Due soon' },
    { name: 'Neural Networks notes', detail: 'Artificial Intelligence · Upload your annotated notes', date: 'Nov 25, 11:59 PM', status: 'In progress' },
    { name: 'Personal portfolio', detail: 'Web Development · Project submission', date: 'Nov 27, 11:59 PM', status: 'Not started' },
    { name: 'Database normalization', detail: 'Database Systems · Worksheet', date: 'Dec 02, 11:59 PM', status: 'Not started' },
  ],
  tests: [
    { name: 'Data Structures mid-term', detail: 'Computer Science · Chapters 1–5', date: 'Nov 28, 9:00 AM', status: 'Scheduled' },
    { name: 'AI fundamentals', detail: 'Artificial Intelligence · Unit 3', date: 'Dec 04, 11:00 AM', status: 'Scheduled' },
  ],
  students: [
    { name: 'Aarav Aryal', detail: 'Semester VI · Data Structures · 92% attendance', date: 'STU-24068', status: 'Active' },
    { name: 'Anisha Paudel', detail: 'Semester VI · Artificial Intelligence · 95% attendance', date: 'STU-24072', status: 'Active' },
    { name: 'Samir Karki', detail: 'Semester VI · Web Development · 88% attendance', date: 'STU-24081', status: 'Review' },
  ],
  teachers: [
    { name: 'Dr. Maya Shrestha', detail: 'Data Structures · Computer Science', date: 'Faculty · CS-014', status: 'Active' },
    { name: 'Prof. Arjun Rai', detail: 'Artificial Intelligence · Computer Science', date: 'Faculty · CS-021', status: 'Active' },
  ],
  results: [
    { name: 'Data Structures', detail: 'Mid-term examination · 42/50', date: 'Nov 18, 2026', status: 'Published' },
    { name: 'Artificial Intelligence', detail: 'Unit assessment · 38/45', date: 'Nov 15, 2026', status: 'Published' },
    { name: 'Web Development', detail: 'Practical project · Awaiting review', date: 'Submitted Nov 12', status: 'Pending' },
  ],
  attendance: [
    { name: 'Computer Science', detail: '23 attended · 1 absence · 1 late', date: 'This semester', status: '92%' },
    { name: 'Artificial Intelligence', detail: '21 attended · 1 absence', date: 'This semester', status: '95%' },
    { name: 'Web Development', detail: '20 attended · 3 absences', date: 'This semester', status: '87%' },
  ],
  messages: [
    { name: 'Anisha Paudel', detail: 'Question about the binary tree assignment', date: '10:42 AM', status: 'Unread' },
    { name: 'Computer Science · VI A', detail: 'A student asked about the tutorial schedule', date: 'Yesterday', status: 'Replied' },
  ],
  notifications: [
    { name: 'Assessment results published', detail: 'Data Structures · Semester VI', date: 'Today, 9:12 AM', status: 'New' },
    { name: 'Classroom schedule updated', detail: 'Artificial Intelligence · Room 204', date: 'Yesterday', status: 'Read' },
  ],
  complaints: [
    { name: 'Classroom projector not connecting', detail: 'Computer Science · Block A, Room 301', date: 'Today, 8:42 AM', status: 'Open' },
    { name: 'Request for assignment extension', detail: 'Web Development · Semester VI', date: 'Nov 21, 2026', status: 'Under review' },
  ],
  reports: [
    { name: 'Semester attendance summary', detail: 'Department-wide · Fall semester 2026', date: 'Updated Nov 22', status: 'Ready' },
    { name: 'Student performance overview', detail: 'Academic analytics · Semester VI', date: 'Updated Nov 20', status: 'Ready' },
  ],
}

export const navForRole = (role: RoleId) => roleNavigation[role]
export const roleFromString = (value: string | undefined): RoleId =>
  roleOptions.find(option => option.id === value)?.id ?? 'student'
