import type { AttendanceConcern, Circular, CoverageItem, FacultyLoad, TimetableClash } from './types'

export const facultyLoads: FacultyLoad[] = [
  { id: 'CS-014', faculty: 'Dr. Maya Shrestha', subject: 'Data Structures', sections: ['VI A', 'VI B'], weeklyHours: 14, targetHours: 16, confirmed: true },
  { id: 'CS-021', faculty: 'Prof. Arjun Rai', subject: 'Artificial Intelligence', sections: ['VI B', 'IV A'], weeklyHours: 18, targetHours: 16, confirmed: false },
  { id: 'CS-033', faculty: 'Ms. Nisha Karki', subject: 'Web Development', sections: ['VI A'], weeklyHours: 10, targetHours: 14, confirmed: false },
]
export const coverage: CoverageItem[] = [
  { id: 'CSC-306', course: 'Data Structures', section: 'VI A', topicsDone: 8, topicsTotal: 10, signOff: 'Needed' },
  { id: 'CSC-320', course: 'Artificial Intelligence', section: 'VI B', topicsDone: 9, topicsTotal: 10, signOff: 'Approved' },
  { id: 'CSC-308', course: 'Web Development', section: 'VI A', topicsDone: 6, topicsTotal: 9, signOff: 'Needed' },
]
export const attendanceConcerns: AttendanceConcern[] = [
  { id: 'IV-B', section: 'IV B', course: 'Database Systems', studentsBelowThreshold: 6, attendanceRate: 72, owner: 'Class teacher: S. Karki' },
  { id: 'VI-A', section: 'VI A', course: 'Data Structures', studentsBelowThreshold: 2, attendanceRate: 86, owner: 'Class teacher: M. Shrestha' },
]
export const timetableClashes: TimetableClash[] = [
  { id: 'FRI-14', slot: 'Friday · 14:00', room: 'Lab 2', sections: ['VI A', 'IV B'], issue: 'Room booked by two sections' },
  { id: 'TUE-11', slot: 'Tuesday · 11:00', room: 'Room 204', sections: ['VI B'], issue: 'Instructor assigned to another class' },
]
export const initialCirculars: Circular[] = [
  { id: 'C-26-18', title: 'Semester VI examination paper sign-off', audience: 'Semester VI faculty', date: 'Dec 04, 2026', status: 'Draft' },
  { id: 'C-26-17', title: 'Exam form submission window', audience: 'All department students', date: 'Dec 01, 2026', status: 'Published' },
]
