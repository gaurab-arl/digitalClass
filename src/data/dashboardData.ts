import {
  Activity,
  AlarmClock,
  Album,
  Bell,
  BookOpen,
  BrainCircuit,
  CalendarDays,
  ChartNoAxesCombined,
  CheckSquare,
  ClipboardCheck,
  ClipboardList,
  FileClock,
  FileText,
  GraduationCap,
  NotebookPen,
  School,
  ShieldCheck,
  Sparkles,
  Users,
  UserRound,
  UserRoundCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { RoleId } from './platform'

export type MetricTone = 'blue' | 'violet' | 'amber' | 'green'

export interface DashboardMetric {
  label: string
  value: string
  change: string
  icon: LucideIcon
  tone: MetricTone
}

export interface ScheduleEntry {
  time: string
  title: string
  detail: string
  state: 'Up next' | 'Upcoming' | 'Scheduled'
}

export interface ActionEntry {
  title: string
  detail: string
  time: string
  icon: LucideIcon
  targetSection?: string
}

export interface RoleOverviewData {
  role: RoleId
  eyebrow: string
  heading: string
  description: string
  period: string
  chartTitle: string
  chartLabel: string
  chartHeadlineValue: string
  chartDelta: string
  chartValues: number[]
  scheduleTitle: string
  schedule: ScheduleEntry[]
  actionTitle: string
  actionItems: ActionEntry[]
  notice: string
}

export interface StudentRecord {
  id: string
  name: string
  email: string
  phone: string
  department: string
  course: string
  semester: string
  section: string
  admissionStatus: 'Admitted' | 'Pending' | 'Waitlisted'
  enrollmentStatus: 'Active' | 'Probation' | 'On Leave'
  attendanceRate: number
  gpa: number
  feeBalance: number
  parentIds: string[]
}

export interface TeacherRecord {
  id: string
  name: string
  email: string
  phone: string
  department: string
  designation: string
  employmentType: 'Full-time' | 'Part-time' | 'Visiting'
  status: 'Active' | 'On Leave' | 'Inactive'
  subjects: string[]
  weeklyHours: number
}

export interface ParentRecord {
  id: string
  name: string
  email: string
  phone: string
  relation: 'Father' | 'Mother' | 'Guardian'
  studentIds: string[]
  accountStatus: 'Active' | 'Invited' | 'Suspended'
}

export interface DepartmentRecord {
  id: string
  code: string
  name: string
  hodName: string
  teacherCount: number
  studentCount: number
  courseCount: number
  avgAttendance: number
  status: 'Active' | 'Restructuring'
}

export interface AcademicCourseItem {
  id: string
  code: string
  title: string
  department: string
  semester: string
  credits: number
  assignedTeacher: string
  sections: string[]
}

export interface AdmissionRecord {
  id: string
  applicantName: string
  program: string
  department: string
  appliedDate: string
  entranceScore: string
  status: 'Pending Review' | 'Approved' | 'Rejected' | 'Enrolled'
}

export interface AttendanceRecord {
  id: string
  department: string
  classSection: string
  date: string
  presentCount: number
  totalCount: number
  lowAttendanceStudents: string[]
}

export interface TimetableSlot {
  id: string
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri'
  timeSlot: string
  department: string
  classSection: string
  subject: string
  teacher: string
  room: string
  hasConflict?: boolean
}

export interface ExamRecord {
  id: string
  examName: string
  subject: string
  department: string
  date: string
  maxMarks: number
  passMarks: number
  status: 'Scheduled' | 'Grading' | 'Published'
}

export interface FeeRecord {
  id: string
  studentId: string
  studentName: string
  department: string
  totalFee: number
  paidAmount: number
  scholarshipDiscount: number
  dueDate: string
  status: 'Paid' | 'Partial' | 'Overdue'
}

export interface AnnouncementItem {
  id: string
  title: string
  body: string
  audience: string
  publishDate: string
  status: 'Published' | 'Scheduled' | 'Draft'
}

export interface NotificationItem {
  id: string
  category: 'System' | 'Admissions' | 'Finance' | 'Academic'
  title: string
  detail: string
  timestamp: string
  deliveryStatus: 'Delivered' | 'Unread' | 'Failed'
}

export interface ReportItem {
  id: string
  name: string
  category: 'Students' | 'Teachers' | 'Attendance' | 'Academics' | 'Finance'
  generatedAt: string
  summary: string
}

export interface PlatformUserAccount {
  id: string
  name: string
  email: string
  role: RoleId
  department: string
  status: 'Active' | 'Deactivated'
  lastActive: string
}

export interface RolePermissionMatrixItem {
  role: RoleId
  label: string
  permissions: {
    managePeople: boolean
    manageAcademics: boolean
    manageFinance: boolean
    publishAnnouncements: boolean
    systemSettings: boolean
  }
}

export interface CollegeSettingsData {
  collegeName: string
  shortCode: string
  academicYear: string
  currentTerm: string
  termStart: string
  termEnd: string
  gradingScale: string
  passingGpa: number
  lowAttendanceThreshold: number
  allowSelfRegistration: boolean
  sessionTimeoutMinutes: number
}

export const ROLE_OVERVIEWS: Record<RoleId, RoleOverviewData> = {
  admin: {
    role: 'admin',
    eyebrow: 'ADMINISTRATION WORKSPACE · COLLEGE OPERATIONS',
    heading: 'College operations overview',
    description: 'Monitor enrollment, admissions, attendance, fee collection, and pending approvals across departments.',
    period: 'Fall semester 2026',
    chartTitle: 'Student enrollment trend',
    chartLabel: 'Active enrolled students across recent intakes',
    chartHeadlineValue: '2,480',
    chartDelta: '+6.4% vs last term',
    chartValues: [2120, 2150, 2190, 2210, 2245, 2280, 2310, 2345, 2380, 2415, 2450, 2480],
    scheduleTitle: 'Today’s administrative schedule',
    schedule: [
      { time: '09:30', title: 'Admissions committee review', detail: 'Undergraduate intake · Conference Room A', state: 'Up next' },
      { time: '12:00', title: 'Department heads sync', detail: 'Attendance & exam readiness · Admin Block', state: 'Upcoming' },
      { time: '15:15', title: 'Fee ledger & scholarship audit', detail: 'Accounts office · Fall semester 2026', state: 'Upcoming' },
    ],
    actionTitle: 'Pending administrative actions',
    actionItems: [
      { title: '18 admission applications awaiting decision', detail: 'Computer Science & Civil Engineering', time: 'Today', icon: ClipboardCheck, targetSection: 'admissions' },
      { title: 'Approve Semester VI exam timetable', detail: 'Examination cell · Final check', time: 'Today', icon: CalendarDays, targetSection: 'timetable' },
      { title: 'Review low-attendance alerts (14 students)', detail: 'Below 75% threshold across 3 departments', time: 'Nov 24', icon: Bell, targetSection: 'attendance' },
    ],
    notice: 'Fee collection for Fall semester 2026 is at 81% with 46 partial or pending accounts.',
  },
  hod: {
    role: 'hod',
    eyebrow: 'HOD WORKSPACE · DEPARTMENT OF COMPUTER SCIENCE',
    heading: 'Department oversight',
    description: 'Track faculty workload, subject assignments, student attendance, and examination readiness.',
    period: 'Fall semester 2026',
    chartTitle: 'Department assessment average',
    chartLabel: 'Average score across Computer Science courses',
    chartHeadlineValue: '84.2%',
    chartDelta: '+4.1% this term',
    chartValues: [74, 75, 76, 78, 77, 80, 79, 81, 82, 83, 83, 84],
    scheduleTitle: 'Department schedule',
    schedule: [
      { time: '10:00', title: 'Faculty teaching load review', detail: 'Semester VI sections · HOD Office', state: 'Up next' },
      { time: '13:30', title: 'Lab equipment & workshop briefing', detail: 'Computer Lab 2 · Technical team', state: 'Upcoming' },
    ],
    actionTitle: 'Department tasks',
    actionItems: [
      { title: 'Confirm lab assistant allocation', detail: 'Data Structures & Web Development', time: 'Today', icon: UserRoundCheck },
      { title: 'Review mid-term marks moderation', detail: 'Artificial Intelligence · VI B', time: 'Tomorrow', icon: ClipboardList },
    ],
    notice: 'Two sections in Semester VI have tutorials scheduled this week.',
  },
  teacher: {
    role: 'teacher',
    eyebrow: 'FACULTY WORKSPACE · COMPUTER SCIENCE',
    heading: 'Good morning, Maya',
    description: 'Your classes and the next decisions on your list.',
    period: 'Fall semester 2026',
    chartTitle: 'Class performance',
    chartLabel: 'Average assessment score',
    chartHeadlineValue: '84.6%',
    chartDelta: '+8.4% this term',
    chartValues: [64, 72, 68, 74, 71, 79, 76, 82, 77, 86, 83, 89],
    scheduleTitle: 'Your teaching schedule',
    schedule: [
      { time: '09:00', title: 'Data Structures · VI A', detail: 'Lecture · Block A, Room 301', state: 'Up next' },
      { time: '11:00', title: 'Programming Fundamentals', detail: 'Lab · Computer Lab 2', state: 'Upcoming' },
      { time: '14:00', title: 'Artificial Intelligence · VI B', detail: 'Seminar · Block B, Room 204', state: 'Upcoming' },
    ],
    actionTitle: 'Teaching desk',
    actionItems: [
      { title: 'Review 8 student submissions', detail: 'Data Structures · Assignment 04', time: 'Today', icon: FileText },
      { title: 'Publish quiz results', detail: 'Artificial Intelligence · Section VI B', time: 'Today', icon: ClipboardCheck },
      { title: 'Approve revised lesson notes', detail: 'Web Development · Semester VI', time: 'Nov 24', icon: NotebookPen },
    ],
    notice: 'Three students in Data Structures may benefit from an additional tutorial this week.',
  },
  student: {
    role: 'student',
    eyebrow: 'STUDENT WORKSPACE · SEMESTER VI',
    heading: 'Good morning, Gaurab',
    description: 'Keep track of today’s lectures, upcoming assignments, attendance, and study goals.',
    period: 'Fall semester 2026',
    chartTitle: 'Your assessment trend',
    chartLabel: 'Recent quiz and coursework scores',
    chartHeadlineValue: '85.4%',
    chartDelta: '+5.2% this term',
    chartValues: [70, 73, 72, 76, 78, 80, 79, 82, 84, 83, 85, 86],
    scheduleTitle: 'Today’s classes',
    schedule: [
      { time: '09:00', title: 'Data Structures · VI A', detail: 'Lecture · Block A, Room 301', state: 'Up next' },
      { time: '11:00', title: 'Programming Fundamentals', detail: 'Lab · Computer Lab 2', state: 'Upcoming' },
    ],
    actionTitle: 'Upcoming work',
    actionItems: [
      { title: 'Data Structures Quiz', detail: 'Due tomorrow at 10:00 AM', time: 'Tomorrow', icon: CheckSquare },
      { title: 'Neural Networks notes', detail: 'Artificial Intelligence · Upload notes', time: 'Nov 25', icon: NotebookPen },
    ],
    notice: 'Your attendance is above 90% across core subjects this semester.',
  },
  parent: {
    role: 'parent',
    eyebrow: 'PARENT WORKSPACE · GUARDIAN VIEW',
    heading: 'Student progress summary',
    description: 'Follow attendance, upcoming tests, examination schedules, and school notices.',
    period: 'Fall semester 2026',
    chartTitle: 'Attendance & score consistency',
    chartLabel: 'Twelve-week engagement trend',
    chartHeadlineValue: '92.0%',
    chartDelta: 'Steady this term',
    chartValues: [88, 90, 89, 91, 92, 91, 93, 92, 94, 92, 93, 92],
    scheduleTitle: 'Upcoming academic dates',
    schedule: [
      { time: 'Nov 28', title: 'Data Structures mid-term', detail: 'Computer Science · Chapters 1–5', state: 'Scheduled' },
      { time: 'Dec 04', title: 'AI fundamentals test', detail: 'Artificial Intelligence · Unit 3', state: 'Scheduled' },
    ],
    actionTitle: 'Recent updates',
    actionItems: [
      { title: 'Assessment results published', detail: 'Data Structures · 42/50', time: 'Today', icon: FileClock },
      { title: 'Classroom schedule updated', detail: 'Artificial Intelligence · Room 204', time: 'Yesterday', icon: Bell },
    ],
    notice: 'No overdue fee notices or attendance alerts recorded for your linked student.',
  },
}

export const ADMIN_METRICS: DashboardMetric[] = [
  { label: 'Total students', value: '2,480', change: '+6.4% vs last term', icon: GraduationCap, tone: 'blue' },
  { label: 'Active teachers', value: '142', change: 'Across 6 departments', icon: UserRoundCheck, tone: 'violet' },
  { label: 'Pending admissions', value: '18', change: 'Awaiting review', icon: ClipboardList, tone: 'amber' },
  { label: 'Fee collected', value: '81%', change: 'Fall semester 2026', icon: ChartNoAxesCombined, tone: 'green' },
]

export const ADMIN_DEPARTMENT_DISTRIBUTION: { department: string; students: number; teachers: number; share: number }[] = [
  { department: 'Computer Science', students: 680, teachers: 38, share: 27 },
  { department: 'Civil Engineering', students: 540, teachers: 29, share: 22 },
  { department: 'Electronics & Comm.', students: 460, teachers: 27, share: 19 },
  { department: 'Business Administration', students: 450, teachers: 24, share: 18 },
  { department: 'Applied Sciences', students: 350, teachers: 24, share: 14 },
]

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: 'STU-24068',
    name: 'Aarav Aryal',
    email: 'aarav.aryal@college.edu.np',
    phone: '+977 9841001122',
    department: 'Computer Science',
    course: 'BSc. CSIT',
    semester: 'Semester VI',
    section: 'VI A',
    admissionStatus: 'Admitted',
    enrollmentStatus: 'Active',
    attendanceRate: 92,
    gpa: 3.68,
    feeBalance: 12000,
    parentIds: ['PAR-101'],
  },
  {
    id: 'STU-24072',
    name: 'Anisha Paudel',
    email: 'anisha.paudel@college.edu.np',
    phone: '+977 9841003344',
    department: 'Computer Science',
    course: 'BSc. CSIT',
    semester: 'Semester VI',
    section: 'VI B',
    admissionStatus: 'Admitted',
    enrollmentStatus: 'Active',
    attendanceRate: 95,
    gpa: 3.84,
    feeBalance: 0,
    parentIds: ['PAR-102'],
  },
  {
    id: 'STU-24081',
    name: 'Samir Karki',
    email: 'samir.karki@college.edu.np',
    phone: '+977 9841005566',
    department: 'Civil Engineering',
    course: 'BE Civil',
    semester: 'Semester IV',
    section: 'IV A',
    admissionStatus: 'Admitted',
    enrollmentStatus: 'Probation',
    attendanceRate: 71,
    gpa: 2.74,
    feeBalance: 25000,
    parentIds: ['PAR-103'],
  },
]

export const INITIAL_TEACHERS: TeacherRecord[] = [
  {
    id: 'FAC-014',
    name: 'Dr. Maya Shrestha',
    email: 'maya.shrestha@college.edu.np',
    phone: '+977 9851002211',
    department: 'Computer Science',
    designation: 'Associate Professor',
    employmentType: 'Full-time',
    status: 'Active',
    subjects: ['Data Structures and Algorithms', 'Design of Algorithms'],
    weeklyHours: 16,
  },
  {
    id: 'FAC-021',
    name: 'Prof. Arjun Rai',
    email: 'arjun.rai@college.edu.np',
    phone: '+977 9851004433',
    department: 'Computer Science',
    designation: 'Professor & HOD',
    employmentType: 'Full-time',
    status: 'Active',
    subjects: ['Artificial Intelligence', 'Machine Learning'],
    weeklyHours: 14,
  },
  {
    id: 'FAC-035',
    name: 'Sita Thapa',
    email: 'sita.thapa@college.edu.np',
    phone: '+977 9851006655',
    department: 'Civil Engineering',
    designation: 'Lecturer',
    employmentType: 'Full-time',
    status: 'On Leave',
    subjects: ['Structural Analysis I', 'Surveying'],
    weeklyHours: 12,
  },
]

export const INITIAL_PARENTS: ParentRecord[] = [
  {
    id: 'PAR-101',
    name: 'Samira Aryal',
    email: 'samira.aryal@example.com',
    phone: '+977 9841009988',
    relation: 'Mother',
    studentIds: ['STU-24068'],
    accountStatus: 'Active',
  },
  {
    id: 'PAR-102',
    name: 'Ramesh Paudel',
    email: 'ramesh.paudel@example.com',
    phone: '+977 9841007766',
    relation: 'Father',
    studentIds: ['STU-24072'],
    accountStatus: 'Active',
  },
  {
    id: 'PAR-103',
    name: 'Bikram Karki',
    email: 'bikram.karki@example.com',
    phone: '+977 9841008877',
    relation: 'Father',
    studentIds: ['STU-24081'],
    accountStatus: 'Invited',
  },
]

export const INITIAL_DEPARTMENTS: DepartmentRecord[] = [
  {
    id: 'DEPT-CS',
    code: 'CS',
    name: 'Computer Science',
    hodName: 'Prof. Arjun Rai',
    teacherCount: 38,
    studentCount: 680,
    courseCount: 14,
    avgAttendance: 91,
    status: 'Active',
  },
  {
    id: 'DEPT-CE',
    code: 'CE',
    name: 'Civil Engineering',
    hodName: 'Dr. Kiran Adhikari',
    teacherCount: 29,
    studentCount: 540,
    courseCount: 12,
    avgAttendance: 87,
    status: 'Active',
  },
  {
    id: 'DEPT-BBA',
    code: 'BBA',
    name: 'Business Administration',
    hodName: 'Prof. Sunita Maharjan',
    teacherCount: 24,
    studentCount: 450,
    courseCount: 10,
    avgAttendance: 89,
    status: 'Active',
  },
]

export const INITIAL_COURSES: AcademicCourseItem[] = [
  {
    id: 'CRS-306',
    code: 'CSC 306',
    title: 'Data Structures and Algorithms',
    department: 'Computer Science',
    semester: 'Semester VI',
    credits: 4,
    assignedTeacher: 'Dr. Maya Shrestha',
    sections: ['VI A', 'VI B'],
  },
  {
    id: 'CRS-320',
    code: 'CSC 320',
    title: 'Artificial Intelligence',
    department: 'Computer Science',
    semester: 'Semester VI',
    credits: 3,
    assignedTeacher: 'Prof. Arjun Rai',
    sections: ['VI A', 'VI B'],
  },
]

export const INITIAL_ADMISSIONS: AdmissionRecord[] = [
  {
    id: 'ADM-2026-019',
    applicantName: 'Pratiksha Gurung',
    program: 'BSc. CSIT',
    department: 'Computer Science',
    appliedDate: 'Nov 22, 2026',
    entranceScore: '82 / 100',
    status: 'Pending Review',
  },
  {
    id: 'ADM-2026-024',
    applicantName: 'Dipesh Magar',
    program: 'BE Civil',
    department: 'Civil Engineering',
    appliedDate: 'Nov 24, 2026',
    entranceScore: '77 / 100',
    status: 'Approved',
  },
]

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'ATT-01',
    department: 'Computer Science',
    classSection: 'Semester VI · VI A',
    date: 'Dec 01, 2026',
    presentCount: 33,
    totalCount: 36,
    lowAttendanceStudents: ['Rohan Shrestha (72%)'],
  },
  {
    id: 'ATT-02',
    department: 'Civil Engineering',
    classSection: 'Semester IV · IV A',
    date: 'Dec 01, 2026',
    presentCount: 27,
    totalCount: 35,
    lowAttendanceStudents: ['Samir Karki (71%)', 'Puja Lama (74%)'],
  },
]

export const INITIAL_TIMETABLE: TimetableSlot[] = [
  {
    id: 'TT-01',
    day: 'Mon',
    timeSlot: '09:00 - 10:30',
    department: 'Computer Science',
    classSection: 'VI A',
    subject: 'Data Structures and Algorithms',
    teacher: 'Dr. Maya Shrestha',
    room: 'Block A, Room 301',
  },
  {
    id: 'TT-02',
    day: 'Tue',
    timeSlot: '11:00 - 12:30',
    department: 'Computer Science',
    classSection: 'VI B',
    subject: 'Artificial Intelligence',
    teacher: 'Prof. Arjun Rai',
    room: 'Block B, Room 204',
  },
]

export const INITIAL_EXAMS: ExamRecord[] = [
  {
    id: 'EXM-101',
    examName: 'Mid-Term Examination',
    subject: 'Data Structures and Algorithms',
    department: 'Computer Science',
    date: 'Dec 14, 2026',
    maxMarks: 50,
    passMarks: 20,
    status: 'Scheduled',
  },
  {
    id: 'EXM-102',
    examName: 'Unit Assessment II',
    subject: 'Artificial Intelligence',
    department: 'Computer Science',
    date: 'Nov 18, 2026',
    maxMarks: 45,
    passMarks: 18,
    status: 'Published',
  },
]

export const INITIAL_FEES: FeeRecord[] = [
  {
    id: 'FEE-501',
    studentId: 'STU-24068',
    studentName: 'Aarav Aryal',
    department: 'Computer Science',
    totalFee: 95000,
    paidAmount: 78000,
    scholarshipDiscount: 5000,
    dueDate: 'Dec 15, 2026',
    status: 'Partial',
  },
  {
    id: 'FEE-502',
    studentId: 'STU-24072',
    studentName: 'Anisha Paudel',
    department: 'Computer Science',
    totalFee: 95000,
    paidAmount: 85000,
    scholarshipDiscount: 10000,
    dueDate: 'Nov 15, 2026',
    status: 'Paid',
  },
]

export const INITIAL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ANC-01',
    title: 'Mid-term examination schedule released',
    body: 'Please verify seating and room allocations for Fall semester 2026.',
    audience: 'All Students & Faculty',
    publishDate: 'Dec 01, 2026',
    status: 'Published',
  },
  {
    id: 'ANC-02',
    title: 'Scholarship verification deadline',
    body: 'Supporting documents must be submitted to the accounts desk before Dec 10.',
    audience: 'Students & Parents',
    publishDate: 'Dec 06, 2026',
    status: 'Scheduled',
  },
]

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'NTF-01',
    category: 'Admissions',
    title: 'New application received',
    detail: 'Pratiksha Gurung applied for BSc. CSIT.',
    timestamp: '25 mins ago',
    deliveryStatus: 'Unread',
  },
  {
    id: 'NTF-02',
    category: 'Finance',
    title: 'Fee receipt generated',
    detail: 'Payment recorded for Anisha Paudel (STU-24072).',
    timestamp: '2 hours ago',
    deliveryStatus: 'Delivered',
  },
]

export const INITIAL_REPORTS: ReportItem[] = [
  {
    id: 'RPT-01',
    name: 'College Enrollment & Intake Summary',
    category: 'Students',
    generatedAt: 'Dec 01, 2026',
    summary: '2,480 active students across 5 academic divisions.',
  },
  {
    id: 'RPT-02',
    name: 'Fall Semester Fee Collection Statement',
    category: 'Finance',
    generatedAt: 'Dec 01, 2026',
    summary: '81% collected; 46 student accounts have open balances.',
  },
]

export const INITIAL_USER_ACCOUNTS: PlatformUserAccount[] = [
  { id: 'USR-01', name: 'Nisha Karki', email: 'nisha.admin@college.edu.np', role: 'admin', department: 'Administration', status: 'Active', lastActive: 'Online now' },
  { id: 'USR-02', name: 'Prof. Arjun Rai', email: 'arjun.rai@college.edu.np', role: 'hod', department: 'Computer Science', status: 'Active', lastActive: '15 mins ago' },
  { id: 'USR-03', name: 'Dr. Maya Shrestha', email: 'maya.shrestha@college.edu.np', role: 'teacher', department: 'Computer Science', status: 'Active', lastActive: '1 hour ago' },
  { id: 'USR-04', name: 'Aarav Aryal', email: 'aarav.aryal@college.edu.np', role: 'student', department: 'Computer Science', status: 'Active', lastActive: 'Today' },
  { id: 'USR-05', name: 'Samira Aryal', email: 'samira.aryal@example.com', role: 'parent', department: 'Computer Science', status: 'Active', lastActive: 'Yesterday' },
]

export const ROLE_PERMISSIONS: RolePermissionMatrixItem[] = [
  { role: 'admin', label: 'Administrator', permissions: { managePeople: true, manageAcademics: true, manageFinance: true, publishAnnouncements: true, systemSettings: true } },
  { role: 'hod', label: 'Head of Department', permissions: { managePeople: false, manageAcademics: true, manageFinance: false, publishAnnouncements: true, systemSettings: false } },
  { role: 'teacher', label: 'Teacher', permissions: { managePeople: false, manageAcademics: false, manageFinance: false, publishAnnouncements: false, systemSettings: false } },
  { role: 'student', label: 'Student', permissions: { managePeople: false, manageAcademics: false, manageFinance: false, publishAnnouncements: false, systemSettings: false } },
  { role: 'parent', label: 'Parent', permissions: { managePeople: false, manageAcademics: false, manageFinance: false, publishAnnouncements: false, systemSettings: false } },
]

export const INITIAL_COLLEGE_SETTINGS: CollegeSettingsData = {
  collegeName: 'Himalayan Valley College of Science & Management',
  shortCode: 'HVCSM',
  academicYear: '2026 - 2027',
  currentTerm: 'Fall semester 2026',
  termStart: '2026-08-15',
  termEnd: '2027-01-20',
  gradingScale: '4.0 GPA Scale',
  passingGpa: 2.0,
  lowAttendanceThreshold: 75,
  allowSelfRegistration: false,
  sessionTimeoutMinutes: 30,
}

export const QUICK_NAV_ICONS = {
  // overview: LayoutDashboard,
  users: Users,
  students: GraduationCap,
  teachers: UserRoundCheck,
  parents: UserRound,
  departments: School,
  academics: BookOpen,
  admissions: ClipboardList,
  attendance: CalendarDays,
  timetable: CalendarDays,
  exams: ClipboardCheck,
  finance: ChartNoAxesCombined,
  announcements: Bell,
  notifications: Bell,
  reports: FileText,
  roles: ShieldCheck,
  ai: BrainCircuit,
  sparkle: Sparkles,
  activity: Activity,
  alarm: AlarmClock,
  album: Album,
}