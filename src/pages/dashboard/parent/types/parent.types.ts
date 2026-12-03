export interface ChildProfile {
  studentId: string
  rollNumber: string
  fullName: string
  program: string
  semester: string
  section: string
  advisorName: string
  advisorEmail: string
  attendancePercent: number
  cgpa: number
  sgpaCurrent: number
  creditsEarned: number
  creditsTotal: number
  feeDueAmount: number
  feeDueDate: string
  standing: 'Good Standing' | 'Attendance Warning' | 'Academic Probation'
}

export interface ParentSubjectItem {
  id: string
  code: string
  name: string
  credits: number
  teacherName: string
  teacherEmail: string
  attendancePercent: number
  internalMarks: number
  internalMax: number
  syllabusProgress: number
  status: 'On Track' | 'Needs Attention'
}

export interface ParentTeacherContact {
  id: string
  name: string
  designation: string
  department: string
  subjectTaught: string
  email: string
  phone: string
  officeRoom: string
  officeHours: string
}

export interface ParentMeetingRequest {
  id: string
  studentId: string
  teacherId: string
  teacherName: string
  subject: string
  preferredDate: string
  preferredSlot: string
  mode: 'In-Person' | 'Online Call'
  note: string
  status: 'Requested' | 'Confirmed'
}

export interface DailyAttendanceLog {
  id: string
  studentId: string
  date: string
  subjectCode: string
  subjectName: string
  status: 'Present' | 'Absent' | 'Late' | 'Excused'
  remarks?: string
}

export interface LeaveRequestRecord {
  id: string
  studentId: string
  fromDate: string
  toDate: string
  reasonCategory: 'Medical' | 'Family Event' | 'Travel' | 'Other'
  details: string
  submittedAt: string
  status: 'Submitted' | 'Acknowledged'
}

export interface ChildAssignmentItem {
  id: string
  studentId: string
  subjectCode: string
  subjectName: string
  title: string
  assignedDate: string
  dueDate: string
  submissionState: 'Submitted' | 'Pending' | 'Late' | 'Graded'
  score?: string
  teacherFeedback?: string
  parentAcknowledged: boolean
}

export interface ChildTestRecord {
  id: string
  studentId: string
  subjectCode: string
  subjectName: string
  testTitle: string
  date: string
  marksObtained: number | null
  maxMarks: number
  classAverage: number | null
  status: 'Evaluated' | 'Upcoming'
}

export interface ExamScheduleAndAdmit {
  id: string
  studentId: string
  examCycle: string
  subjectCode: string
  subjectName: string
  examDate: string
  shiftTime: string
  hallRoom: string
  seatNumber: string
  eligibility: 'Eligible' | 'Fee Hold' | 'Attendance Short'
}

export interface SemesterResultRecord {
  id: string
  studentId: string
  semester: string
  subjectCode: string
  subjectName: string
  credits: number
  internalScore: number
  externalScore: number
  totalScore: number
  grade: string
  gradePoint: number
}

export interface ParentNotificationRecord {
  id: string
  studentId: string
  category: 'Attendance' | 'Results' | 'Fees' | 'Schedule'
  title: string
  message: string
  createdAt: string
  read: boolean
  actionPath?: string
}

export interface GuardianAccountProfile {
  parentId: string
  fullName: string
  relation: string
  email: string
  phone: string
  alternatePhone: string
  address: string
  notifyByEmail: boolean
  notifyBySms: boolean
  lowAttendanceAlertThreshold: number
}
