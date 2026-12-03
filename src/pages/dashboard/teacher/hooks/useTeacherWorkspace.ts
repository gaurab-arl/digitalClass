import { useState } from 'react'
import { initialAttendance, initialPosts, initialSubmissions, initialTopics, teachingClasses } from '../data'
import type { AttendanceMark, ClassPost } from '../types'

export function useTeacherWorkspace() {
  const [attendance, setAttendance] = useState(initialAttendance)
  const [submissions, setSubmissions] = useState(initialSubmissions)
  const [topics, setTopics] = useState(initialTopics)
  const [posts, setPosts] = useState(initialPosts)
  const setAttendanceStatus = (studentId: string, status: AttendanceMark['status']) => setAttendance(rows => rows.map(row => row.studentId === studentId ? { ...row, status } : row))
  const gradeSubmission = (id: string, score: number | null) => setSubmissions(rows => rows.map(row => row.id === id ? { ...row, score } : row))
  const toggleTopic = (id: string) => setTopics(rows => rows.map(row => row.id === id ? { ...row, done: !row.done } : row))
  const addPost = (title: string, kind: ClassPost['kind'], audience: string) => setPosts(rows => [{ id: `P-${rows.length + 19}`, title, audience, kind, date: 'Today' }, ...rows])
  return { classes: teachingClasses, attendance, submissions, topics, posts, setAttendanceStatus, gradeSubmission, toggleTopic, addPost }
}
export type TeacherWorkspace = ReturnType<typeof useTeacherWorkspace>
