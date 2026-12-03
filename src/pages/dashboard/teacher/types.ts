export type TeachingClass = { id: string; name: string; time: string; room: string; students: number; subject: string }
export type AttendanceMark = { studentId: string; student: string; status: 'Present' | 'Absent' | 'Late' }
export type Submission = { id: string; student: string; assignment: string; submitted: string; score: number | null }
export type LessonTopic = { id: string; subject: string; section: string; topic: string; done: boolean }
export type ClassPost = { id: string; title: string; audience: string; kind: 'Note' | 'Announcement'; date: string }
