import type { RoleId } from '../../../data/platform'
import type { BoardSpec } from '../../../common/components/RoleBoard'

const row = (title: string, detail: string, meta: string, status: string) => ({ title, detail, meta, status })

const parentBoards: Record<string, BoardSpec> = {
  'student-overview': {
    eyebrow: 'MY CHILD · AARAV ARYAL',
    title: 'Student overview',
    subtitle: 'Aarav’s class, teachers, and how this week is going.',
    stats: [
      { label: 'Semester', value: 'VI A', hint: 'Computer Science' },
      { label: 'Average', value: '84.6%', hint: 'Up 2.4 pts' },
      { label: 'Attendance', value: '92%', hint: 'On track' },
      { label: 'Due soon', value: '04', hint: 'Next is tomorrow' },
    ],
    rows: [
      row('Class teacher', 'Dr. Maya Shrestha · Data Structures', 'Room 301', 'Active'),
      row('Next class', 'Data Structures quiz', 'Nov 24, 10:00', 'Upcoming'),
      row('Wellbeing note', 'Contributing well in group work', 'Today', 'Clear'),
    ],
    asideTitle: 'Aarav is having a steady week.',
    asideBody: 'A short review before tomorrow’s quiz is the only suggestion from class.',
    asideAction: { label: 'See assignments', to: '/app/parent/assignments' },
  },
  subjects: {
    eyebrow: 'MY CHILD · SUBJECTS',
    title: 'Subjects',
    subtitle: 'What Aarav is studying this semester.',
    rows: [
      row('Data Structures', 'CSC 306 · Dr. Maya Shrestha', 'In progress', 'Active'),
      row('Artificial Intelligence', 'CSC 320 · Prof. Arjun Rai', 'In progress', 'Active'),
      row('Web Development', 'CSC 308 · Ms. Nisha Karki', 'Project stage', 'Active'),
    ],
    asideTitle: 'Three subjects, all on track.',
    asideBody: 'Web Development is the one with a project deadline next week.',
  },
  teachers: {
    eyebrow: 'MY CHILD · TEACHERS',
    title: 'Teachers',
    subtitle: 'The faculty who teach Aarav this term.',
    rows: [
      row('Dr. Maya Shrestha', 'Class teacher · Data Structures', 'Office A-214', 'Active'),
      row('Prof. Arjun Rai', 'Artificial Intelligence', 'Office B-402', 'Active'),
      row('Ms. Nisha Karki', 'Web Development', 'Lab 2', 'Active'),
    ],
    asideTitle: 'A parent check-in is booked.',
    asideBody: 'Nov 28, online, with Ms. Maya Shrestha.',
  },
  attendance: {
    eyebrow: 'MY CHILD · ATTENDANCE',
    title: 'Attendance',
    subtitle: 'Aarav’s presence against the 75% exam rule.',
    stats: [
      { label: 'Overall', value: '92%', hint: 'Eligible' },
      { label: 'Required', value: '75%', hint: 'College rule' },
      { label: 'Absences', value: '04', hint: 'This semester' },
      { label: 'Late', value: '01', hint: 'This month' },
    ],
    rows: [
      row('Computer Science', '23 attended · 1 absence · 1 late', 'This semester', '92%'),
      row('Artificial Intelligence', '21 attended · 1 absence', 'This semester', '95%'),
      row('Web Development', '20 attended · 3 absences', 'This semester', '87%'),
    ],
    asideTitle: 'Attendance is comfortably above the line.',
    asideBody: 'Web Development is the lowest subject, still clear of 75%.',
  },
  assignments: {
    eyebrow: 'MY CHILD · ASSIGNMENTS',
    title: 'Assignments',
    subtitle: 'Homework Aarav still has open.',
    rows: [
      row('Data Structures quiz', 'Short answers and a coding task', 'Nov 24, 10:00 AM', 'Due soon'),
      row('Neural network notes', 'Annotated notes upload', 'Nov 25', 'In progress'),
      row('Personal portfolio', 'Web Development project', 'Nov 27', 'Not started'),
    ],
    asideTitle: 'Tomorrow’s quiz is the nearest deadline.',
    asideBody: 'The portfolio has not been started. It is due in five days.',
  },
  tests: {
    eyebrow: 'MY CHILD · TESTS',
    title: 'Tests',
    subtitle: 'Class tests on Aarav’s calendar.',
    rows: [
      row('Data Structures mid-term', 'Chapters 1–5', 'Nov 28, 9:00 AM', 'Scheduled'),
      row('AI fundamentals', 'Unit 3', 'Dec 4, 11:00 AM', 'Scheduled'),
    ],
    asideTitle: 'Two tests are on the calendar.',
    asideBody: 'Neither clashes with the parent–teacher check-in.',
  },
  examinations: {
    eyebrow: 'MY CHILD · EXAMINATIONS',
    title: 'Examinations',
    subtitle: 'Semester exams once the department publishes the routine.',
    rows: [
      row('Semester VI theory', 'Routine is with the department', 'Draft', 'Review'),
      row('Lab practicals', 'Lab 2 · Dec 8–10', 'Booked', 'Scheduled'),
    ],
    asideTitle: 'The final routine is not published yet.',
    asideBody: 'You will see it here the day the head of department approves it.',
  },
  results: {
    eyebrow: 'MY CHILD · RESULTS',
    title: 'Results',
    subtitle: 'Scores the school has released for Aarav.',
    rows: [
      row('Data Structures', 'Mid-term · 42/50', 'Nov 18', 'Published'),
      row('Artificial Intelligence', 'Unit assessment · 38/45', 'Nov 15', 'Published'),
      row('Web Development', 'Practical still with the teacher', 'Nov 12', 'Pending'),
    ],
    asideTitle: 'Two results are in.',
    asideBody: 'The practical project is the only mark still pending.',
  },
  'ai/summary': {
    eyebrow: 'INSIGHTS · AI SUMMARY',
    title: 'AI academic summary',
    subtitle: 'A plain-language read of Aarav’s week. Saved notes stay on this device.',
    rows: [
      row('This week', 'Quiz tomorrow, notes due the next day, portfolio still open', 'Today', 'Ready'),
      row('Attendance', '92% overall, clear of the exam rule', 'This semester', 'Clear'),
    ],
    asideTitle: 'The short version for home.',
    asideBody: 'Steady attendance, one quiz tomorrow, one project not started.',
    ai: {
      placeholder: 'Ask about attendance, the next deadline, or a subject',
      starter: 'Summarize what Aarav should focus on before Thursday.',
      reply: 'Focus on the Data Structures quiz tomorrow, then the neural-network notes. The portfolio can wait until the weekend.',
    },
  },
  notifications: {
    eyebrow: 'COMMUNICATION',
    title: 'Notifications',
    subtitle: 'School messages about Aarav.',
    rows: [
      row('Results published', 'Data Structures mid-term is available', 'Today, 9:12 AM', 'New'),
      row('Room update', 'AI class is now in Room 204', 'Yesterday', 'Read'),
      row('Check-in reminder', 'Parent–teacher meeting on Nov 28', 'Nov 20', 'Read'),
    ],
    asideTitle: 'One new result notice.',
    asideBody: 'Open results to see the 42/50 from the mid-term.',
    asideAction: { label: 'Open results', to: '/app/parent/results' },
  },
  profile: {
    eyebrow: 'ACCOUNT',
    title: 'Profile',
    subtitle: 'The parent account linked to Aarav Aryal.',
    rows: [
      row('Samira Aryal', 'Mother · linked to STU-24068', 'samira.aryal@email.com', 'Active'),
      row('Contact preference', 'Email and in-app notices', 'Verified', 'Active'),
    ],
    asideTitle: 'This account only sees Aarav.',
    asideBody: 'School staff updates flow in through notifications.',
  },
}

const adminExtras: Record<string, BoardSpec> = {
  hods: {
    eyebrow: 'PEOPLE · HEADS OF DEPARTMENT',
    title: 'HODs',
    subtitle: 'Department leads and the offices they sign for.',
    rows: [
      row('Arjun Rai', 'Computer Science · 24 teachers · 428 students', 'CS-HOD', 'Active'),
      row('Laxmi Gurung', 'Civil Engineering', 'CE-HOD', 'Active'),
      row('Bikash Thapa', 'Business Administration', 'BA-HOD', 'Active'),
    ],
    asideTitle: 'Three departments have a confirmed lead.',
    asideBody: 'Computer Science still has one elective without a teacher.',
    asideAction: { label: 'Open departments', to: '/app/admin/departments' },
  },
  semesters: {
    eyebrow: 'ACADEMIC SETUP · SEMESTERS',
    title: 'Semesters',
    subtitle: 'Terms the college is running and the one that is current.',
    rows: [
      row('Fall 2026', 'Current teaching term · Nov 2 to Mar 14', 'Current', 'Active'),
      row('Spring 2027', 'Dates drafted, not published', 'Next', 'Review'),
    ],
    asideTitle: 'Fall 2026 is the live term.',
    asideBody: 'Exam forms for this term open on December 1.',
    composer: { primary: 'Semester', secondary: 'Dates' },
  },
  'academic-structure': {
    eyebrow: 'ACADEMIC SETUP · STRUCTURE',
    title: 'Academic structure',
    subtitle: 'How programs, semesters, and sections fit together.',
    rows: [
      row('BSc CS', '8 semesters · 4 active sections in VI', 'Computer Science', 'Active'),
      row('BE Civil', '8 semesters · 2 sections', 'Civil Engineering', 'Active'),
      row('BBA', '8 semesters · 3 sections', 'Business', 'Active'),
    ],
    asideTitle: 'Structure matches the current catalogue.',
    asideBody: 'Subject codes live on the subjects page.',
    asideAction: { label: 'Open subjects', to: '/app/admin/subjects' },
  },
  complaints: {
    eyebrow: 'ENGAGEMENT · COMPLAINTS',
    title: 'Complaints',
    subtitle: 'Issues raised by students and staff.',
    rows: [
      row('Projector in Room 301', 'Computer Science · Block A', 'Today, 8:42 AM', 'Open'),
      row('Assignment extension', 'Web Development · Semester VI', 'Nov 21', 'Review'),
    ],
    asideTitle: 'The projector ticket is still open.',
    asideBody: 'Facilities has not marked it done.',
    composer: { primary: 'Issue', secondary: 'Location' },
  },
  feedback: {
    eyebrow: 'ENGAGEMENT · FEEDBACK',
    title: 'Feedback',
    subtitle: 'Comments collected from classes this month.',
    rows: [
      row('VI A · Data Structures', 'Pace is good, want more lab time', 'Nov 19', 'New'),
      row('VI B · AI', 'Room change was communicated late', 'Nov 21', 'Review'),
    ],
    asideTitle: 'Lab time is the repeated request.',
    asideBody: 'Friday Lab 2 is free after the elective is staffed.',
  },
  'ai/management': {
    eyebrow: 'SYSTEM · AI',
    title: 'AI management',
    subtitle: 'Which AI tools are visible to each role. This console does not call an external model.',
    rows: [
      row('Student study space', 'Assistant, planner, quiz, exam prep', 'Enabled', 'Active'),
      row('Teacher drafting desk', 'Quiz stems and explanations', 'Enabled', 'Active'),
      row('Parent summary', 'Plain-language week summary', 'Enabled', 'Active'),
    ],
    asideTitle: 'All three role tools are switched on.',
    asideBody: 'They store notes in the browser only until a model is connected.',
    ai: {
      placeholder: 'Write a policy note for staff',
      starter: 'Remind staff that AI notes in this demo stay on the device.',
      reply: 'Saved locally. No provider is connected, so this does not generate a live answer.',
    },
  },
  'audit-logs': {
    eyebrow: 'SYSTEM · AUDIT',
    title: 'Audit logs',
    subtitle: 'A sample of recent workspace actions for the demo.',
    rows: [
      row('Result published', 'Data Structures mid-term · Semester VI', 'Today, 9:12', 'Published'),
      row('Room updated', 'AI seminar → Room 204', 'Yesterday', 'Updated'),
      row('Student record edited', 'STU-24081 attendance note', 'Nov 21', 'Review'),
    ],
    asideTitle: 'These entries are sample data.',
    asideBody: 'They illustrate the log a real audit trail would show.',
  },
}

const catalogs: Partial<Record<RoleId, Record<string, BoardSpec>>> = {
  parent: parentBoards,
  admin: adminExtras,
}

export function boardFor(role: RoleId, section: string) {
  return catalogs[role]?.[section]
}
