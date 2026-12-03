import { useState } from 'react'
import type { TeacherWorkspace } from '../hooks/useTeacherWorkspace'
import type { AttendanceMark } from '../types'
import { TeacherPage, TeacherTable } from '../components/TeacherPage'

export function ClassesSection({ workspace }: { workspace: TeacherWorkspace }) {
  return <TeacherPage eyebrow="CLASSROOM" title="My classes" description="Assigned sections, room details, and the next teaching period."><TeacherTable headers={['Section', 'Subject', 'Time', 'Room', 'Enrolment']}>
    {workspace.classes.map(item => <tr key={item.id}><td><strong>{item.name}</strong></td><td>{item.subject}</td><td>{item.time}</td><td>{item.room}</td><td>{item.students}</td></tr>)}
  </TeacherTable></TeacherPage>
}
export function AttendanceSection({ workspace }: { workspace: TeacherWorkspace }) {
  return <TeacherPage eyebrow="CLASS REGISTER" title="Attendance" description="Mark the sample register for Data Structures · VI A."><TeacherTable headers={['Student', 'Student ID', 'Status']}>
    {workspace.attendance.map(item => <tr key={item.studentId}><td><strong>{item.student}</strong></td><td>{item.studentId}</td><td><select aria-label={`Attendance for ${item.student}`} value={item.status} onChange={event => workspace.setAttendanceStatus(item.studentId, event.target.value as AttendanceMark['status'])}><option>Present</option><option>Absent</option><option>Late</option></select></td></tr>)}
  </TeacherTable><p className="workflow-footnote">Register changes stay in this demo session.</p></TeacherPage>
}
export function GradingSection({ workspace }: { workspace: TeacherWorkspace }) {
  return <TeacherPage eyebrow="ASSESSMENT DESK" title="Grade submissions" description="Enter a mark out of 20 for the submitted class work."><TeacherTable headers={['Student', 'Assignment', 'Submitted', 'Mark / 20']}>
    {workspace.submissions.map(item => <tr key={item.id}><td><strong>{item.student}</strong></td><td>{item.assignment}</td><td>{item.submitted}</td><td><input className="workflow-score" aria-label={`Mark for ${item.student}`} type="number" min="0" max="20" value={item.score ?? ''} placeholder="—" onChange={event => { const value = event.target.value === '' ? null : Number(event.target.value); if (value === null || (value >= 0 && value <= 20)) workspace.gradeSubmission(item.id, value) }} /></td></tr>)}
  </TeacherTable></TeacherPage>
}
export function LessonsSection({ workspace }: { workspace: TeacherWorkspace }) {
  return <TeacherPage eyebrow="SYLLABUS PROGRESS" title="Lesson completion" description="Track taught topics against your assigned sections."><TeacherTable headers={['Subject', 'Section', 'Topic', 'Completion']}>
    {workspace.topics.map(item => <tr key={item.id}><td>{item.subject}</td><td>{item.section}</td><td><strong>{item.topic}</strong></td><td><label className="workflow-check"><input type="checkbox" checked={item.done} onChange={() => workspace.toggleTopic(item.id)} /> {item.done ? 'Complete' : 'Mark complete'}</label></td></tr>)}
  </TeacherTable></TeacherPage>
}
export function ClassNotesSection({ workspace }: { workspace: TeacherWorkspace }) {
  const [title, setTitle] = useState('')
  const [kind, setKind] = useState<'Note' | 'Announcement'>('Note')
  const [audience, setAudience] = useState('Data Structures · VI A')
  return <TeacherPage eyebrow="CLASSROOM COMMUNICATION" title="Class notes and announcements" description="Post a note or a short announcement to one of your assigned sections.">
    <form className="workflow-compose" onSubmit={event => { event.preventDefault(); if (title.trim()) { workspace.addPost(title.trim(), kind, audience); setTitle('') } }}><label htmlFor="post-title">Title</label><input id="post-title" value={title} onChange={event => setTitle(event.target.value)} placeholder="e.g. Binary tree practice examples" required /><label htmlFor="post-kind">Type</label><select id="post-kind" value={kind} onChange={event => setKind(event.target.value as 'Note' | 'Announcement')}><option>Note</option><option>Announcement</option></select><label htmlFor="post-audience">Section</label><select id="post-audience" value={audience} onChange={event => setAudience(event.target.value)}>{workspace.classes.map(item => <option key={item.id}>{item.name}</option>)}</select><button className="primary-button">Post to class</button></form>
    <TeacherTable headers={['Type', 'Post', 'Audience', 'Date']}>
      {workspace.posts.map(item => <tr key={item.id}><td>{item.kind}</td><td><strong>{item.title}</strong></td><td>{item.audience}</td><td>{item.date}</td></tr>)}
    </TeacherTable>
  </TeacherPage>
}

export function TeacherAccountSection() {
  return <TeacherPage eyebrow="ACCOUNT" title="Teaching profile" description="Contact and assignment details shown to your classes."><section className="role-board"><dl className="workflow-details"><div><dt>Faculty member</dt><dd>Dr. Maya Shrestha</dd></div><div><dt>Department</dt><dd>Computer Science</dd></div><div><dt>Faculty ID</dt><dd>CS-014</dd></div><div><dt>Office</dt><dd>Block A · Room 214</dd></div><div><dt>Office hours</dt><dd>Monday and Wednesday · 13:00–14:00</dd></div></dl></section></TeacherPage>
}
