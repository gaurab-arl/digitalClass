import type {
  ChildAssignmentItem,
  ChildProfile,
  ChildTestRecord,
  DailyAttendanceLog,
  ExamScheduleAndAdmit,
  GuardianAccountProfile,
  LeaveRequestRecord,
  ParentNotificationRecord,
  ParentSubjectItem,
  ParentTeacherContact,
  SemesterResultRecord,
} from '../types/parent.types'

export const PARENT_CHILDREN: ChildProfile[] = [
  {
    studentId: 'STU-24068',
    rollNumber: 'CS-2080-014',
    fullName: 'Aarav Aryal',
    program: 'BSc. CSIT',
    semester: 'Semester VI',
    section: 'Section A',
    advisorName: 'Dr. Maya Shrestha',
    advisorEmail: 'maya.shrestha@college.edu.np',
    attendancePercent: 92,
    cgpa: 3.68,
    sgpaCurrent: 3.74,
    creditsEarned: 96,
    creditsTotal: 126,
    feeDueAmount: 12000,
    feeDueDate: 'Dec 15, 2026',
    standing: 'Good Standing',
  },
  {
    studentId: 'STU-25104',
    rollNumber: 'CE-2081-029',
    fullName: 'Pranav Aryal',
    program: 'BE Civil Engineering',
    semester: 'Semester II',
    section: 'Section B',
    advisorName: 'Dr. Kiran Adhikari',
    advisorEmail: 'kiran.adhikari@college.edu.np',
    attendancePercent: 74,
    cgpa: 3.12,
    sgpaCurrent: 3.05,
    creditsEarned: 32,
    creditsTotal: 140,
    feeDueAmount: 0,
    feeDueDate: 'Settled',
    standing: 'Attendance Warning',
  },
]

export const CHILD_SUBJECTS: Record<string, ParentSubjectItem[]> = {
  'STU-24068': [
    { id: 'SUB-1', code: 'CSC 306', name: 'Data Structures & Algorithms', credits: 4, teacherName: 'Dr. Maya Shrestha', teacherEmail: 'maya.shrestha@college.edu.np', attendancePercent: 94, internalMarks: 23, internalMax: 25, syllabusProgress: 82, status: 'On Track' },
    { id: 'SUB-2', code: 'CSC 320', name: 'Artificial Intelligence', credits: 3, teacherName: 'Prof. Arjun Rai', teacherEmail: 'arjun.rai@college.edu.np', attendancePercent: 91, internalMarks: 21, internalMax: 25, syllabusProgress: 76, status: 'On Track' },
    { id: 'SUB-3', code: 'CSC 308', name: 'Web Engineering', credits: 3, teacherName: 'Ms. Nisha Karki', teacherEmail: 'nisha.karki@college.edu.np', attendancePercent: 89, internalMarks: 20, internalMax: 25, syllabusProgress: 85, status: 'On Track' },
    { id: 'SUB-4', code: 'CSC 312', name: 'Operating Systems', credits: 3, teacherName: 'Mr. Binod Dahal', teacherEmail: 'binod.dahal@college.edu.np', attendancePercent: 93, internalMarks: 22, internalMax: 25, syllabusProgress: 80, status: 'On Track' },
  ],
  'STU-25104': [
    { id: 'SUB-5', code: 'CIV 104', name: 'Engineering Mechanics', credits: 4, teacherName: 'Dr. Kiran Adhikari', teacherEmail: 'kiran.adhikari@college.edu.np', attendancePercent: 72, internalMarks: 16, internalMax: 25, syllabusProgress: 78, status: 'Needs Attention' },
    { id: 'SUB-6', code: 'MTH 108', name: 'Engineering Mathematics II', credits: 3, teacherName: 'Mrs. Sarita Joshi', teacherEmail: 'sarita.joshi@college.edu.np', attendancePercent: 76, internalMarks: 18, internalMax: 25, syllabusProgress: 81, status: 'On Track' },
  ],
}

export const CHILD_TEACHERS: Record<string, ParentTeacherContact[]> = {
  'STU-24068': [
    { id: 'TCH-1', name: 'Dr. Maya Shrestha', designation: 'Associate Professor & Class Advisor', department: 'Computer Science', subjectTaught: 'Data Structures & Algorithms', email: 'maya.shrestha@college.edu.np', phone: '+977 9851002211', officeRoom: 'Block A · Room 208', officeHours: 'Mon & Wed · 2:00 PM – 4:00 PM' },
    { id: 'TCH-2', name: 'Prof. Arjun Rai', designation: 'Professor & HOD', department: 'Computer Science', subjectTaught: 'Artificial Intelligence', email: 'arjun.rai@college.edu.np', phone: '+977 9851004433', officeRoom: 'Block B · HOD Office', officeHours: 'Tue & Thu · 11:00 AM – 1:00 PM' },
    { id: 'TCH-3', name: 'Ms. Nisha Karki', designation: 'Senior Lecturer', department: 'Computer Science', subjectTaught: 'Web Engineering', email: 'nisha.karki@college.edu.np', phone: '+977 9851007788', officeRoom: 'Lab Block · Room 104', officeHours: 'Fri · 1:00 PM – 3:00 PM' },
  ],
  'STU-25104': [
    { id: 'TCH-4', name: 'Dr. Kiran Adhikari', designation: 'Professor & HOD', department: 'Civil Engineering', subjectTaught: 'Engineering Mechanics', email: 'kiran.adhikari@college.edu.np', phone: '+977 9851009911', officeRoom: 'Civil Block · Room 302', officeHours: 'Mon & Thu · 3:00 PM – 4:30 PM' },
  ],
}

export const INITIAL_ATTENDANCE_LOGS: DailyAttendanceLog[] = [
  { id: 'ATT-101', studentId: 'STU-24068', date: 'Dec 02, 2026', subjectCode: 'CSC 306', subjectName: 'Data Structures & Algorithms', status: 'Present' },
  { id: 'ATT-102', studentId: 'STU-24068', date: 'Dec 02, 2026', subjectCode: 'CSC 320', subjectName: 'Artificial Intelligence', status: 'Present' },
  { id: 'ATT-103', studentId: 'STU-24068', date: 'Dec 01, 2026', subjectCode: 'CSC 308', subjectName: 'Web Engineering', status: 'Late', remarks: 'Arrived 10 mins after bell' },
  { id: 'ATT-104', studentId: 'STU-24068', date: 'Nov 29, 2026', subjectCode: 'CSC 312', subjectName: 'Operating Systems', status: 'Absent', remarks: 'Unexcused absence' },
  { id: 'ATT-105', studentId: 'STU-25104', date: 'Dec 02, 2026', subjectCode: 'CIV 104', subjectName: 'Engineering Mechanics', status: 'Absent', remarks: 'Below 75% warning triggered' },
  { id: 'ATT-106', studentId: 'STU-25104', date: 'Dec 01, 2026', subjectCode: 'MTH 108', subjectName: 'Engineering Mathematics II', status: 'Present' },
]

export const INITIAL_LEAVE_REQUESTS: LeaveRequestRecord[] = [
  { id: 'LV-01', studentId: 'STU-24068', fromDate: '2026-11-18', toDate: '2026-11-18', reasonCategory: 'Medical', details: 'Dental appointment in the morning session.', submittedAt: 'Nov 17, 2026', status: 'Acknowledged' },
]

export const INITIAL_ASSIGNMENTS: ChildAssignmentItem[] = [
  { id: 'ASG-1', studentId: 'STU-24068', subjectCode: 'CSC 306', subjectName: 'Data Structures & Algorithms', title: 'Balanced Binary Search Tree Lab Report', assignedDate: 'Nov 24, 2026', dueDate: 'Dec 04, 2026', submissionState: 'Pending', parentAcknowledged: false },
  { id: 'ASG-2', studentId: 'STU-24068', subjectCode: 'CSC 320', subjectName: 'Artificial Intelligence', title: 'A* Pathfinding Heuristic Analysis', assignedDate: 'Nov 18, 2026', dueDate: 'Nov 28, 2026', submissionState: 'Graded', score: '19 / 20', teacherFeedback: 'Well-structured complexity comparison.', parentAcknowledged: true },
  { id: 'ASG-3', studentId: 'STU-24068', subjectCode: 'CSC 308', subjectName: 'Web Engineering', title: 'REST API Authentication Middleware', assignedDate: 'Nov 15, 2026', dueDate: 'Nov 25, 2026', submissionState: 'Late', score: '15 / 20', teacherFeedback: 'Submitted 1 day past deadline.', parentAcknowledged: false },
  { id: 'ASG-4', studentId: 'STU-25104', subjectCode: 'CIV 104', subjectName: 'Engineering Mechanics', title: 'Truss Load Distribution Problem Set', assignedDate: 'Nov 26, 2026', dueDate: 'Dec 05, 2026', submissionState: 'Pending', parentAcknowledged: false },
]

export const CHILD_TESTS: ChildTestRecord[] = [
  { id: 'TST-1', studentId: 'STU-24068', subjectCode: 'CSC 306', subjectName: 'Data Structures & Algorithms', testTitle: 'Unit Test II · Trees & Heaps', date: 'Nov 22, 2026', marksObtained: 22, maxMarks: 25, classAverage: 18.4, status: 'Evaluated' },
  { id: 'TST-2', studentId: 'STU-24068', subjectCode: 'CSC 320', subjectName: 'Artificial Intelligence', testTitle: 'Quiz 03 · Propositional Logic', date: 'Nov 19, 2026', marksObtained: 17, maxMarks: 20, classAverage: 14.9, status: 'Evaluated' },
  { id: 'TST-3', studentId: 'STU-24068', subjectCode: 'CSC 312', subjectName: 'Operating Systems', testTitle: 'Class Test · Memory Paging', date: 'Dec 06, 2026', marksObtained: null, maxMarks: 25, classAverage: null, status: 'Upcoming' },
  { id: 'TST-4', studentId: 'STU-25104', subjectCode: 'CIV 104', subjectName: 'Engineering Mechanics', testTitle: 'Mid-Unit Test · Equilibrium', date: 'Nov 21, 2026', marksObtained: 13, maxMarks: 25, classAverage: 16.2, status: 'Evaluated' },
]

export const EXAM_TIMETABLE: ExamScheduleAndAdmit[] = [
  { id: 'EX-1', studentId: 'STU-24068', examCycle: 'Fall Semester Final Board 2026', subjectCode: 'CSC 306', subjectName: 'Data Structures & Algorithms', examDate: 'Dec 16, 2026', shiftTime: '10:00 AM – 1:00 PM', hallRoom: 'Main Exam Hall A', seatNumber: 'A-14', eligibility: 'Eligible' },
  { id: 'EX-2', studentId: 'STU-24068', examCycle: 'Fall Semester Final Board 2026', subjectCode: 'CSC 320', subjectName: 'Artificial Intelligence', examDate: 'Dec 19, 2026', shiftTime: '10:00 AM – 1:00 PM', hallRoom: 'Main Exam Hall A', seatNumber: 'A-14', eligibility: 'Eligible' },
  { id: 'EX-3', studentId: 'STU-24068', examCycle: 'Fall Semester Final Board 2026', subjectCode: 'CSC 308', subjectName: 'Web Engineering', examDate: 'Dec 22, 2026', shiftTime: '10:00 AM – 1:00 PM', hallRoom: 'Block B · Hall 2', seatNumber: 'B-08', eligibility: 'Eligible' },
  { id: 'EX-4', studentId: 'STU-25104', examCycle: 'Fall Semester Final Board 2026', subjectCode: 'CIV 104', subjectName: 'Engineering Mechanics', examDate: 'Dec 17, 2026', shiftTime: '1:30 PM – 4:30 PM', hallRoom: 'Civil Hall 1', seatNumber: 'C-21', eligibility: 'Attendance Short' },
]

export const SEMESTER_RESULTS: SemesterResultRecord[] = [
  { id: 'RES-1', studentId: 'STU-24068', semester: 'Semester V', subjectCode: 'CSC 301', subjectName: 'Design & Analysis of Algorithms', credits: 4, internalScore: 23, externalScore: 64, totalScore: 87, grade: 'A', gradePoint: 4.0 },
  { id: 'RES-2', studentId: 'STU-24068', semester: 'Semester V', subjectCode: 'CSC 303', subjectName: 'Database Management Systems', credits: 4, internalScore: 22, externalScore: 59, totalScore: 81, grade: 'A-', gradePoint: 3.7 },
  { id: 'RES-3', studentId: 'STU-24068', semester: 'Semester V', subjectCode: 'CSC 305', subjectName: 'Computer Networks', credits: 3, internalScore: 20, externalScore: 55, totalScore: 75, grade: 'B+', gradePoint: 3.3 },
  { id: 'RES-4', studentId: 'STU-24068', semester: 'Semester IV', subjectCode: 'CSC 252', subjectName: 'Theory of Computation', credits: 3, internalScore: 21, externalScore: 58, totalScore: 79, grade: 'B+', gradePoint: 3.3 },
  { id: 'RES-5', studentId: 'STU-25104', semester: 'Semester I', subjectCode: 'MTH 101', subjectName: 'Engineering Mathematics I', credits: 4, internalScore: 18, externalScore: 52, totalScore: 70, grade: 'B', gradePoint: 3.0 },
]

export const INITIAL_PARENT_NOTIFICATIONS: ParentNotificationRecord[] = [
  { id: 'PN-1', studentId: 'STU-24068', category: 'Fees', title: 'Semester VI installment reminder', message: 'Remaining balance of NPR 12,000 is due before Dec 15, 2026.', createdAt: 'Today, 09:15 AM', read: false, actionPath: '/app/parent/student-overview' },
  { id: 'PN-2', studentId: 'STU-24068', category: 'Results', title: 'AI Lab evaluation published', message: 'Aarav scored 19/20 in A* Pathfinding Heuristic Analysis.', createdAt: 'Yesterday', read: false, actionPath: '/app/parent/assignments' },
  { id: 'PN-3', studentId: 'STU-25104', category: 'Attendance', title: 'Attendance dipped below 75%', message: 'Pranav’s attendance in Engineering Mechanics is 72%. Minimum 75% is required for board exams.', createdAt: '2 days ago', read: false, actionPath: '/app/parent/attendance' },
]

export const INITIAL_GUARDIAN_PROFILE: GuardianAccountProfile = {
  parentId: 'PAR-101',
  fullName: 'Samira Aryal',
  relation: 'Mother',
  email: 'samira.aryal@example.com',
  phone: '+977 9841009988',
  alternatePhone: '+977 9801122334',
  address: 'Lazimpat, Kathmandu, Bagmati Province',
  notifyByEmail: true,
  notifyBySms: true,
  lowAttendanceAlertThreshold: 75,
}
