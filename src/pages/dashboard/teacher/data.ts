import type { AttendanceMark, ClassPost, LessonTopic, Submission, TeachingClass } from './types'

export const teachingClasses: TeachingClass[] = [
  { id: 'ds-6a', name: 'Data Structures · VI A', time: '09:00–10:00', room: 'Room 301', students: 36, subject: 'Data Structures' },
  { id: 'pf-2b', name: 'Programming Fundamentals · II B', time: '11:00–12:30', room: 'Computer Lab 2', students: 28, subject: 'Programming Fundamentals' },
  { id: 'ai-6b', name: 'Artificial Intelligence · VI B', time: '14:00–15:00', room: 'Room 204', students: 32, subject: 'Artificial Intelligence' },
]
export const initialAttendance: AttendanceMark[] = [
  { studentId: 'STU-24068', student: 'Aarav Aryal', status: 'Present' },
  { studentId: 'STU-24072', student: 'Anisha Paudel', status: 'Late' },
  { studentId: 'STU-24081', student: 'Samir Karki', status: 'Absent' },
]
export const initialSubmissions: Submission[] = [
  { id: 'S-041', student: 'Aarav Aryal', assignment: 'Binary search tree', submitted: 'Today, 08:14', score: null },
  { id: 'S-042', student: 'Anisha Paudel', assignment: 'Binary search tree', submitted: 'Yesterday, 17:40', score: null },
  { id: 'S-039', student: 'Samir Karki', assignment: 'Graph traversal worksheet', submitted: 'Nov 28', score: 18 },
]
export const initialTopics: LessonTopic[] = [
  { id: 't1', subject: 'Data Structures', section: 'VI A', topic: 'Binary search trees', done: true },
  { id: 't2', subject: 'Data Structures', section: 'VI A', topic: 'Balanced trees', done: false },
  { id: 't3', subject: 'Artificial Intelligence', section: 'VI B', topic: 'Search heuristics', done: false },
]
export const initialPosts: ClassPost[] = [
  { id: 'P-18', title: 'Tree traversal examples', audience: 'Data Structures · VI A', kind: 'Note', date: 'Nov 29' },
  { id: 'P-17', title: 'Thursday room change to 204', audience: 'Artificial Intelligence · VI B', kind: 'Announcement', date: 'Nov 28' },
]
