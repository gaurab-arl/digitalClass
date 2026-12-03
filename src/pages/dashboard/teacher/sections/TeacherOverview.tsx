import { ArrowRight, BookOpenCheck, ClipboardCheck, ListChecks } from 'lucide-react'
import type { TeacherWorkspace } from '../hooks/useTeacherWorkspace'
import { TeacherTable } from '../components/TeacherPage'

export default function TeacherOverview({ workspace, open }: { workspace: TeacherWorkspace; open: (section: string) => void }) {
  const pending = workspace.submissions.filter(item => item.score === null).length
  const nextClass = workspace.classes[0]

  return (
    <section className="page-stack teacher-workspace">
      <header className="dc-hero-banner dc-hero-banner-dark">
        <div className="dc-hero-banner-copy">
          <span className="dc-hero-banner-eyebrow">
            Next class · {nextClass.time}
          </span>
          <h1>{nextClass.name}</h1>
          <p>{nextClass.room} · {nextClass.students} students · Your teaching day, with classroom actions close at hand.</p>
        </div>
        <div className="dc-hero-banner-actions">
          <button type="button" className="light-button" onClick={() => open('attendance')}>
            Take attendance <ArrowRight size={15} />
          </button>
          <button type="button" className="plain-button" onClick={() => open('grading')}>
            Grade submissions
          </button>
        </div>
      </header>

      <div className="workflow-counts">
        <button type="button" onClick={() => open('grading')}>
          <ClipboardCheck />
          <span><strong>{pending} submissions</strong><small>Waiting for a mark</small></span>
          <ArrowRight />
        </button>
        <button type="button" onClick={() => open('lessons')}>
          <ListChecks />
          <span><strong>{workspace.topics.filter(topic => !topic.done).length} topics</strong><small>Still to complete</small></span>
          <ArrowRight />
        </button>
        <button type="button" onClick={() => open('class-notes')}>
          <BookOpenCheck />
          <span><strong>{workspace.posts.length} class posts</strong><small>Notes and announcements</small></span>
          <ArrowRight />
        </button>
      </div>

      <section className="role-board">
        <div className="dc-section-head">
          <div>
            <h2>Personal schedule</h2>
            <p>Active classes and room assignments for today</p>
          </div>
          <button type="button" className="plain-button" onClick={() => open('classes')}>
            View all classes
          </button>
        </div>
        <TeacherTable headers={['Class', 'Time', 'Room', 'Students']}>
          {workspace.classes.map(item => (
            <tr key={item.id}>
              <td><strong>{item.name}</strong></td>
              <td>{item.time}</td>
              <td>{item.room}</td>
              <td><span className="role-pill">{item.students} students</span></td>
            </tr>
          ))}
        </TeacherTable>
      </section>
    </section>
  )
}
