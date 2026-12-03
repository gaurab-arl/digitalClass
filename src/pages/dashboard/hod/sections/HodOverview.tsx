import { ArrowRight, Building2, ClipboardCheck, DoorOpen, Users } from 'lucide-react'
import type { HodWorkspace } from '../hooks/useHodWorkspace'
import { HodTable } from '../components/HodPage'

export default function HodOverview({ workspace, open }: { workspace: HodWorkspace; open: (section: string) => void }) {
  const unconfirmed = workspace.loads.filter(load => !load.confirmed).length
  const approvals = workspace.coverageItems.filter(item => item.signOff === 'Needed').length

  return (
    <section className="page-stack hod-workspace">
      <header className="dc-hero-banner">
        <div className="dc-hero-banner-copy">
          <span className="dc-hero-banner-eyebrow">
            <Building2 size={13} /> Computer Science · Department Office
          </span>
          <h1>Department decisions</h1>
          <p>Items that need a department decision this week across faculty load, syllabus sign-off, and timetable.</p>
        </div>
        <div className="dc-hero-banner-actions">
          <button type="button" className="primary-button" onClick={() => open('faculty-load')}>
            Review teaching loads <ArrowRight size={15} />
          </button>
          <button type="button" className="secondary-button" onClick={() => open('timetable')}>
            Timetable clashes
          </button>
        </div>
      </header>

      <div className="workflow-counts">
        <button type="button" onClick={() => open('faculty-load')}>
          <Users />
          <span><strong>{unconfirmed} teaching loads</strong><small>Need confirmation</small></span>
          <ArrowRight />
        </button>
        <button type="button" onClick={() => open('coverage')}>
          <ClipboardCheck />
          <span><strong>{approvals} paper sign-offs</strong><small>Syllabus coverage review</small></span>
          <ArrowRight />
        </button>
        <button type="button" onClick={() => open('timetable')}>
          <DoorOpen />
          <span><strong>{workspace.timetableClashes.length} timetable clashes</strong><small>Room or instructor conflict</small></span>
          <ArrowRight />
        </button>
      </div>

      <section className="role-board">
        <div className="dc-section-head">
          <div>
            <h2>Attendance shortage watch</h2>
            <p>Sections with students below the 75% exam eligibility threshold.</p>
          </div>
          <button type="button" className="plain-button" onClick={() => open('attendance-watch')}>
            Full watch list
          </button>
        </div>
        <HodTable headers={['Section', 'Course', 'Below threshold', 'Average attendance', 'Follow-up owner']}>
          {workspace.attendanceConcerns.map(item => (
            <tr key={item.id}>
              <td><strong>{item.section}</strong></td>
              <td>{item.course}</td>
              <td><span className="role-pill role-pill-amber">{item.studentsBelowThreshold} students</span></td>
              <td>{item.attendanceRate}%</td>
              <td>{item.owner}</td>
            </tr>
          ))}
        </HodTable>
      </section>
    </section>
  )
}
