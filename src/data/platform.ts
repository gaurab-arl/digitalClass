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

export type Metric = { label: string; value: string; change: string; icon: LucideIcon; tone: 'blue' | 'violet' | 'green' | 'amber' }
export type ActivityItem = { title: string; detail: string; time: string; icon: LucideIcon }
export type DashboardData = {
  eyebrow: string; heading: string; description: string; period: string
  metrics: Metric[]; chartTitle: string; chartLabel: string; chartValues: number[]
  scheduleTitle: string; schedule: { time: string; title: string; detail: string; state: string }[]
  actionTitle: string; actionItems: ActivityItem[]; notice: string; image: string
}

const classroomImage = 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=84'
const studyGroupImage = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=82'
const studentStudyImage = 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=82'

export const imageAssets = { classroom: classroomImage, group: studyGroupImage, student: studentStudyImage }

export const dashboardData: Record<RoleId, DashboardData> = {
  student: {
    eyebrow: 'MONDAY · SEMESTER VI', heading: 'Good morning, Gaurab', description: 'Your week at a glance. Pick up where you left off.',
    period: 'Fall semester 2026', image: studentStudyImage, chartTitle: 'Learning progress', chartLabel: 'Overall course completion',
    metrics: [
      { label: 'Enrolled subjects', value: '06', change: 'Across this semester', icon: BookOpen, tone: 'blue' },
      { label: 'Attendance', value: '92%', change: '3% above requirement', icon: CalendarDays, tone: 'green' },
      { label: 'Due this week', value: '04', change: 'Next: tomorrow at 10 AM', icon: ClipboardList, tone: 'amber' },
      { label: 'Semester average', value: '84.6%', change: 'Up 2.4% this term', icon: ChartNoAxesCombined, tone: 'violet' },
    ],
    chartValues: [47, 58, 52, 69, 64, 77, 73, 86, 80, 94, 89, 100],
    scheduleTitle: 'Today’s classes', schedule: [
      { time: '08:00', title: 'Artificial Intelligence', detail: 'Lecture · Block B, Room 204', state: 'In progress' },
      { time: '10:00', title: 'Data Structures', detail: 'Practical · Lab 3', state: 'Up next' },
      { time: '13:00', title: 'Web Development', detail: 'Lecture · Block C, Room 108', state: 'Upcoming' },
    ],
    actionTitle: 'What needs your attention', actionItems: [
      { title: 'Data Structures Quiz', detail: 'Computer Science · Due tomorrow, 10:00 AM', time: 'Tomorrow', icon: ClipboardCheck },
      { title: 'Neural Networks notes', detail: 'Artificial Intelligence · Continue your notes', time: 'Nov 25', icon: NotebookPen },
      { title: 'Portfolio assignment', detail: 'Web Development · Submission open', time: 'Nov 27', icon: FileText },
    ],
    notice: 'Your AI study guide suggests a 20-minute review of tree traversal before tomorrow’s quiz.',
  },
  teacher: {
    eyebrow: 'FACULTY WORKSPACE · COMPUTER SCIENCE', heading: 'Good morning, Maya', description: 'Your classes and the next decisions on your list.',
    period: 'Fall semester 2026', image: classroomImage, chartTitle: 'Class performance', chartLabel: 'Average assessment score',
    metrics: [
      { label: 'Classes today', value: '03', change: 'Next class at 9:00 AM', icon: School, tone: 'blue' },
      { label: 'Students', value: '86', change: 'Across 3 active classes', icon: Users, tone: 'violet' },
      { label: 'To review', value: '12', change: '8 submissions · 4 quizzes', icon: ClipboardCheck, tone: 'amber' },
      { label: 'Average attendance', value: '94%', change: 'Across your classes', icon: CalendarDays, tone: 'green' },
    ],
    chartValues: [64, 72, 68, 74, 71, 79, 76, 82, 77, 86, 83, 89],
    scheduleTitle: 'Your teaching schedule', schedule: [
      { time: '09:00', title: 'Data Structures · VI A', detail: 'Lecture · Block A, Room 301', state: 'Up next' },
      { time: '11:00', title: 'Programming Fundamentals', detail: 'Lab · Computer Lab 2', state: 'Upcoming' },
      { time: '14:00', title: 'Artificial Intelligence · VI B', detail: 'Seminar · Block B, Room 204', state: 'Upcoming' },
    ],
    actionTitle: 'Teaching desk', actionItems: [
      { title: 'Review 8 student submissions', detail: 'Data Structures · Assignment 04', time: 'Today', icon: FileText },
      { title: 'Publish quiz results', detail: 'Artificial Intelligence · Section VI B', time: 'Today', icon: ClipboardCheck },
      { title: 'Approve revised lesson notes', detail: 'Web Development · Semester VI', time: 'Nov 24', icon: NotebookPen },
    ],
    notice: 'Three students in Data Structures may benefit from an additional tutorial this week.',
  },
  hod: {
    eyebrow: 'DEPARTMENT OFFICE · COMPUTER SCIENCE', heading: 'Department overview', description: 'A current view of teaching, attendance and academic progress.',
    period: 'Fall semester 2026', image: studyGroupImage, chartTitle: 'Department performance', chartLabel: 'Average term results',
    metrics: [
      { label: 'Enrolled students', value: '428', change: 'Across 12 active sections', icon: Users, tone: 'blue' },
      { label: 'Teaching staff', value: '24', change: '2 assignments to confirm', icon: UserRoundCheck, tone: 'violet' },
      { label: 'Average attendance', value: '91.8%', change: 'Across the department', icon: CalendarDays, tone: 'green' },
      { label: 'Open academic issues', value: '07', change: '3 need review this week', icon: MessageSquareWarning, tone: 'amber' },
    ],
    chartValues: [71, 74, 70, 77, 78, 75, 82, 80, 84, 83, 87, 89],
    scheduleTitle: 'Department calendar', schedule: [
      { time: '09:30', title: 'Semester coordination', detail: 'Faculty meeting · Conference room', state: 'Today' },
      { time: '11:00', title: 'Curriculum review', detail: 'Subject allocation · Room 402', state: 'Today' },
      { time: '14:30', title: 'Academic progress review', detail: 'Section VI · Department office', state: 'Today' },
    ],
    actionTitle: 'Department follow-up', actionItems: [
      { title: 'Review subject allocation', detail: '2 subjects need a confirmed instructor', time: 'Priority', icon: BookOpen },
      { title: 'Attendance needs follow-up', detail: 'Section IV B · 6 students below threshold', time: 'Today', icon: CalendarDays },
      { title: 'Approve examination routine', detail: 'Semester VI · Draft ready for review', time: 'Nov 25', icon: ClipboardCheck },
    ],
    notice: 'Semester examination planning is underway. Two subject schedules are waiting for confirmation.',
  },
  parent: {
    eyebrow: 'FAMILY VIEW · STUDENT: AARAV ARYAL', heading: 'A clear view of the school week', description: 'Aarav’s learning, attendance and upcoming commitments.',
    period: 'Fall semester 2026', image: studentStudyImage, chartTitle: 'Academic progress', chartLabel: 'Current semester average',
    metrics: [
      { label: 'Semester average', value: '84.6%', change: 'Up 2.4% this term', icon: ChartNoAxesCombined, tone: 'blue' },
      { label: 'Attendance', value: '92%', change: 'On track this semester', icon: CalendarDays, tone: 'green' },
      { label: 'Upcoming work', value: '04', change: 'Next deadline tomorrow', icon: ClipboardList, tone: 'amber' },
      { label: 'Teacher updates', value: '02', change: 'One message to review', icon: Bell, tone: 'violet' },
    ],
    chartValues: [51, 56, 63, 61, 70, 68, 74, 79, 77, 83, 80, 87],
    scheduleTitle: 'Coming up at school', schedule: [
      { time: 'Nov 24', title: 'Data Structures Quiz', detail: 'Computer Science · Semester VI', state: 'Tomorrow' },
      { time: 'Nov 25', title: 'Neural Networks notes', detail: 'Artificial Intelligence', state: 'Due this week' },
      { time: 'Nov 28', title: 'Parent–teacher check-in', detail: 'With Ms. Maya Shrestha · Online', state: 'Scheduled' },
    ],
    actionTitle: 'Recent updates', actionItems: [
      { title: 'Class teacher shared a note', detail: 'Aarav is contributing well in group discussions.', time: 'Today', icon: Mail },
      { title: 'Assignment received', detail: 'Web Development · Portfolio draft', time: 'Yesterday', icon: CheckSquare },
      { title: 'Attendance summary is ready', detail: 'Computer Science · October report', time: 'Nov 20', icon: CalendarDays },
    ],
    notice: 'Aarav is maintaining a steady routine. A short review session before the Data Structures quiz may help.',
  },
  admin: {
    eyebrow: 'SCHOOL OPERATIONS · ADMINISTRATION', heading: 'System overview', description: 'Manage the people, academic structure and operations of your school.',
    period: 'School year 2026–27', image: classroomImage, chartTitle: 'Platform activity', chartLabel: 'Monthly active accounts',
    metrics: [
      { label: 'Active learners', value: '2,480', change: 'Across 5 departments', icon: GraduationCap, tone: 'blue' },
      { label: 'Faculty members', value: '146', change: '12 departments', icon: UserRoundCheck, tone: 'violet' },
      { label: 'Open requests', value: '18', change: '6 awaiting assignment', icon: ClipboardList, tone: 'amber' },
      { label: 'System availability', value: '99.8%', change: 'Current school year', icon: Activity, tone: 'green' },
    ],
    chartValues: [48, 57, 55, 62, 70, 68, 74, 77, 80, 79, 88, 94],
    scheduleTitle: 'Administration calendar', schedule: [
      { time: '10:00', title: 'New faculty onboarding', detail: 'Academic operations · Meeting room 1', state: 'Today' },
      { time: '13:30', title: 'Semester structure review', detail: 'Academic office · Room 205', state: 'Today' },
      { time: '15:00', title: 'Support request triage', detail: 'Student services · Online', state: 'Today' },
    ],
    actionTitle: 'Operations queue', actionItems: [
      { title: 'Assign 6 incoming support requests', detail: 'Student services · Unassigned', time: 'Priority', icon: ClipboardList },
      { title: 'Review department access', detail: '2 staff accounts pending approval', time: 'Today', icon: ShieldCheck },
      { title: 'Academic calendar update', detail: 'Semester dates ready for publishing', time: 'Nov 25', icon: CalendarDays },
    ],
    notice: 'Two faculty accounts are awaiting approval. Review account access before the next teaching week.',
  },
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
