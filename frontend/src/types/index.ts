// Shapes returned by the API. The API uses snake_case; lib/api.ts converts to
// camelCase, so these match docs/api-contract.md field for field.

export type Role = 'student' | 'teacher' | 'hod' | 'parent' | 'admin'

export type Page<T> = { count: number; next: string | null; previous: string | null; results: T[] }
export type FileRef = { id: string; name: string; size: number; url: string }

export type User = {
  id: string
  role: Role
  fullName: string
  email: string
  phone: string
  title: string
  /** Id of the matching student or teacher record. */
  profileId: string | null
  department: string
  /** Parents only: the students linked to this account. */
  children: { id: string; fullName: string; program: string; section: string }[]
  notifyEmail: boolean
  notifyApp: boolean
}

/* ---------- People ---------- */
export type Student = {
  id: string
  rollNo: string
  fullName: string
  email: string
  phone: string
  program: string
  department: string
  semester: number
  section: string
  status: 'active' | 'probation' | 'on_leave' | 'graduated'
  attendanceRate: number
  gpa: number
  feeBalance: number
  guardianName: string
  guardianPhone: string
}
export type Teacher = {
  id: string
  employeeId: string
  fullName: string
  email: string
  phone: string
  department: string
  designation: string
  employment: 'full_time' | 'part_time' | 'visiting'
  status: 'active' | 'on_leave' | 'inactive'
  office: string
  officeHours: string
}
export type Guardian = { id: string; fullName: string; relation: string; email: string; phone: string; studentNames: string; status: 'active' | 'invited' | 'suspended' }
export type Account = { id: string; fullName: string; email: string; role: Role; status: 'active' | 'pending' | 'deactivated'; lastActive: string | null }

/* ---------- Academics ---------- */
export type Department = { id: string; code: string; name: string; hodName: string; teacherCount: number; studentCount: number; status: 'active' | 'inactive' }
export type Subject = { id: string; code: string; title: string; department: string; semester: number; credits: number; teacherName: string }
export type Term = { id: string; name: string; startsOn: string; endsOn: string; status: 'current' | 'upcoming' | 'closed' }
export type Program = { id: string; name: string; department: string; semesters: number; sections: string; intake: number }
export type FacultyLoad = { id: string; teacherName: string; employeeId: string; classes: string[]; weeklyHours: number; targetHours: number; confirmed: boolean }
export type SyllabusItem = { id: string; classId: string; subject: string; section: string; teacherName: string; topicsDone: number; topicsTotal: number; paperApproved: boolean }
export type AttendanceConcern = { studentId: string; studentName: string; section: string; classId: string; subject: string; rate: number; teacherName: string; notified: boolean }

/* ---------- Classroom ---------- */
export type Meeting = { day: number; start: string; end: string; room: string }
export type Classroom = {
  id: string
  name: string
  subjectCode: string
  section: string
  semester: number
  room: string
  teacherId: string
  teacherName: string
  studentCount: number
  /** Only sent to the class teacher and administrators. */
  joinCode: string | null
  description: string
  meetings: Meeting[]
  archived: boolean
}
export type Comment = { id: string; authorName: string; body: string; createdAt: string }
export type Post = { id: string; classId: string; authorId: string; authorName: string; body: string; files: FileRef[]; createdAt: string; comments: Comment[] }

export type WorkType = 'assignment' | 'quiz' | 'material'
export type Question = { id: string; prompt: string; options: string[]; /** Hidden from students until they submit. */ answer: number | null }
export type Classwork = {
  id: string
  classId: string
  className: string
  type: WorkType
  title: string
  instructions: string
  topic: string
  dueAt: string | null
  points: number | null
  files: FileRef[]
  questions: Question[]
  createdAt: string
  turnedInCount: number
  assignedCount: number
}
export type SubmissionStatus = 'assigned' | 'turned_in' | 'returned' | 'missing'
export type Submission = {
  id: string
  classworkId: string
  classworkTitle: string
  classId: string
  className: string
  points: number | null
  studentId: string
  studentName: string
  status: SubmissionStatus
  late: boolean
  text: string
  files: FileRef[]
  answers: Record<string, number>
  submittedAt: string | null
  score: number | null
  feedback: string
}
/** A piece of classwork together with the student's own submission. */
export type TodoItem = { work: Classwork; submission: Submission }
export type SyllabusTopic = { id: string; classId: string; title: string; done: boolean }
export type MarkSheet = { work: Classwork[]; rows: { studentId: string; studentName: string; scores: Record<string, number | null> }[] }

export type Mark = 'present' | 'absent' | 'late' | 'excused'
export type Register = { date: string; saved: boolean; records: { studentId: string; studentName: string; rollNo: string; mark: Mark }[] }
export type AttendanceSummary = {
  overall: number
  required: number
  subjects: { classId: string; subject: string; held: number; attended: number; rate: number }[]
  log: { id: string; date: string; subject: string; mark: Mark }[]
}
export type Leave = { id: string; studentId: string; studentName: string; startsOn: string; endsOn: string; reason: string; status: 'pending' | 'approved' | 'declined' }

/* ---------- Timetable, exams, results ---------- */
export type Slot = { id: string; classId: string; subject: string; section: string; teacherName: string; day: number; start: string; end: string; room: string }
export type Clash = { id: string; day: number; start: string; end: string; kind: 'room' | 'teacher' | 'section'; detail: string; slots: Slot[] }
export type Exam = { id: string; title: string; subject: string; semester: number; section: string; date: string; start: string; end: string; room: string; maxMarks: number; status: 'draft' | 'scheduled' | 'grading' | 'published' }
export type Result = { id: string; studentId: string; semester: number; subjectCode: string; subject: string; credits: number; internal: number; external: number; grade: string; gradePoint: number }

/* ---------- Office ---------- */
export type Fee = { id: string; studentId: string; studentName: string; title: string; amount: number; paid: number; dueOn: string; status: 'paid' | 'partial' | 'due' | 'overdue'; payments: { id: string; amount: number; method: string; paidOn: string; receiptNo: string }[] }
export type Admission = { id: string; fullName: string; email: string; program: string; appliedOn: string; score: number; status: 'review' | 'approved' | 'rejected' | 'enrolled' }
export type Notice = { id: string; title: string; body: string; audience: 'everyone' | 'students' | 'teachers' | 'parents'; authorName: string; publishedAt: string; status: 'published' | 'draft'; pinned: boolean }
export type Alert = { id: string; title: string; body: string; link: string; read: boolean; createdAt: string }
export type Ticket = { id: string; subject: string; category: 'facilities' | 'academic' | 'accounts' | 'feedback'; body: string; raisedBy: string; status: 'open' | 'in_progress' | 'resolved'; createdAt: string; replies: Comment[] }
export type AuditLog = { id: string; actor: string; action: string; target: string; createdAt: string }
export type RolePermission = { role: Role; label: string; permissions: Record<string, boolean> }
export type CollegeSettings = { collegeName: string; shortCode: string; address: string; attendanceMinimum: number; passMark: number; gradingScale: string; allowSignup: boolean; aiStudyHelp: boolean }
export type CollegeSummary = {
  students: number
  teachers: number
  classes: number
  attendanceToday: number
  feesBilled: number
  feesCollected: number
  pendingAdmissions: number
  openTickets: number
  departments: { name: string; students: number; attendance: number }[]
  attendanceWeek: { date: string; rate: number }[]
}

/* ---------- Study space ---------- */
export type StudySession = { id: string; subject: string; topic: string; date: string; minutes: number; done: boolean }
export type Flashcard = { id: string; subject: string; front: string; back: string; known: boolean; /** The note it was made from, if any. */ noteId: string | null }

/* ---------- AI study ---------- */
export type Note = {
  id: string
  title: string
  body: string
  classId: string | null
  className: string
  topicId: string | null
  /** Notes shared by a teacher are read-only for students. */
  source: 'mine' | 'class'
  authorName: string
  updatedAt: string
  cardCount: number
  bestScore: number | null
}
export type Quote = { noteId: string; noteTitle: string; text: string }
export type ChatMessage = { id: string; from: 'student' | 'assistant'; text: string; quotes: Quote[] }
export type NoteSummary = { points: string[]; terms: string[] }
export type Practice = { id: string; noteId: string; title: string; questions: Question[]; answers: Record<string, number>; score: number | null; masteryBefore: number | null; masteryAfter: number | null; takenAt: string | null }

export type PathStep = { topicId: string; title: string; state: 'mastered' | 'next' | 'open' | 'later'; mastery: number | null; noteId: string | null }
export type LearningPath = { classId: string; className: string; examOn: string | null; steps: PathStep[] }
export type Recommendation = { id: string; kind: 'work' | 'revise' | 'attendance' | 'cards' | 'note'; title: string; reason: string; minutes: number; link: string; action: string }
export type Progress = { coursework: number; mastery: number; attendance: number; syllabus: number; trend: { label: string; score: number }[] }

/* ---------- Insights for staff and parents ---------- */
export type ClassInsight = { classId: string; name: string; section: string; meetings: Meeting[]; students: number; average: number | null; attendance: number; toGrade: number; missing: number; spread: number[]; topics: { title: string; average: number }[]; attendanceTrend: number[] }
export type AtRisk = { studentId: string; name: string; section: string; attendance: number; average: number | null; missing: number; level: 'high' | 'medium'; reasons: string[] }
export type StudentPoint = { studentId: string; name: string; attendance: number; average: number }
export type WeeklySummary = { headline: string; good: string[]; watch: string[] }
export type LessonPlan = { goals: string[]; blocks: { title: string; minutes: number; detail: string }[] }
