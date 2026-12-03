import { useState } from 'react'
import type { HodWorkspace } from '../hooks/useHodWorkspace'
import { HodPage, HodTable } from '../components/HodPage'

export function FacultyLoadSection({ workspace }: { workspace: HodWorkspace }) {
  return <HodPage eyebrow="FACULTY & LOAD" title="Teaching load" description="Confirm assignments and spot uneven weekly contact hours."><HodTable headers={['Faculty', 'Subject and sections', 'Hours / target', 'Decision']}>
    {workspace.loads.map(item => <tr key={item.id}><td><strong>{item.faculty}</strong><small className="workflow-subline">{item.id}</small></td><td>{item.subject} · {item.sections.join(', ')}</td><td>{item.weeklyHours} / {item.targetHours}</td><td>{item.confirmed ? <span className="workflow-status">Confirmed</span> : <button className="secondary-button" onClick={() => workspace.confirmLoad(item.id)}>Confirm load</button>}</td></tr>)}
  </HodTable></HodPage>
}
export function CoverageSection({ workspace }: { workspace: HodWorkspace }) {
  return <HodPage eyebrow="SYLLABUS & EXAMINATIONS" title="Coverage and paper sign-off" description="Review course progress before approving examination papers."><HodTable headers={['Course', 'Section', 'Topics complete', 'Paper sign-off']}>
    {workspace.coverageItems.map(item => <tr key={item.id}><td><strong>{item.course}</strong><small className="workflow-subline">{item.id}</small></td><td>{item.section}</td><td>{item.topicsDone} of {item.topicsTotal}</td><td>{item.signOff === 'Approved' ? <span className="workflow-status">Approved</span> : <button className="secondary-button" onClick={() => workspace.approvePaper(item.id)}>Approve paper</button>}</td></tr>)}
  </HodTable></HodPage>
}
export function AttendanceWatchSection({ workspace }: { workspace: HodWorkspace }) {
  return <HodPage eyebrow="SECTION ATTENDANCE" title="Shortage watchlist" description="Follow up with class teachers before exam-form eligibility is affected."><HodTable headers={['Section', 'Course', 'Below 75%', 'Attendance', 'Follow-up owner']}>
    {workspace.attendanceConcerns.map(item => <tr key={item.id}><td><strong>{item.section}</strong></td><td>{item.course}</td><td>{item.studentsBelowThreshold}</td><td>{item.attendanceRate}%</td><td>{item.owner}</td></tr>)}
  </HodTable></HodPage>
}
export function TimetableSection({ workspace }: { workspace: HodWorkspace }) {
  return <HodPage eyebrow="ROOMS & TIMETABLE" title="Clash resolution" description="Resolve shared-room and instructor overlaps before publishing the routine."><HodTable headers={['Time', 'Room', 'Sections', 'Conflict']}>
    {workspace.timetableClashes.map(item => <tr key={item.id}><td><strong>{item.slot}</strong></td><td>{item.room}</td><td>{item.sections.join(', ')}</td><td>{item.issue}</td></tr>)}
  </HodTable></HodPage>
}
export function CircularsReportsSection({ workspace }: { workspace: HodWorkspace }) {
  const [title, setTitle] = useState('')
  const exportCsv = () => {
    const rows = [['Section', 'Course', 'Below threshold', 'Attendance'], ...workspace.attendanceConcerns.map(row => [row.section, row.course, String(row.studentsBelowThreshold), `${row.attendanceRate}%`])]
    const csv = rows.map(row => row.map(value => `"${value.replaceAll('"', '""')}"`).join(',')).join('\n')
    const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); link.download = 'department-attendance-watch.csv'; link.click(); URL.revokeObjectURL(link.href)
  }
  return <HodPage eyebrow="DEPARTMENT COMMUNICATION & RECORDS" title="Circulars and audit reports" description="Publish department notices and export a dated attendance watchlist." action={<button className="secondary-button" onClick={exportCsv}>Export attendance CSV</button>}>
    <form className="workflow-compose" onSubmit={event => { event.preventDefault(); if (title.trim()) { workspace.addCircular(title.trim()); setTitle('') } }}><label htmlFor="hod-circular">New circular title</label><input id="hod-circular" value={title} onChange={event => setTitle(event.target.value)} placeholder="e.g. Internal marks submission deadline" required /><button className="primary-button">Save draft</button></form>
    <HodTable headers={['Circular', 'Audience', 'Date', 'Status']}>
      {workspace.circulars.map(item => <tr key={item.id}><td><strong>{item.title}</strong><small className="workflow-subline">{item.id}</small></td><td>{item.audience}</td><td>{item.date}</td><td>{item.status === 'Published' ? <span className="workflow-status">Published</span> : <button className="secondary-button" onClick={() => workspace.publishCircular(item.id)}>Publish</button>}</td></tr>)}
    </HodTable>
  </HodPage>
}

export function HodAccountSection() {
  return <HodPage eyebrow="ACCOUNT" title="Department profile" description="Department contact details used for academic coordination."><section className="role-board"><dl className="workflow-details"><div><dt>Head of Department</dt><dd>Prof. Arjun Rai</dd></div><div><dt>Department</dt><dd>Computer Science</dd></div><div><dt>Office</dt><dd>Block B · Room 402</dd></div><div><dt>Contact</dt><dd>arjun.rai@school.edu</dd></div><div><dt>Office hours</dt><dd>Sunday–Thursday · 10:00–16:00</dd></div></dl></section></HodPage>
}
