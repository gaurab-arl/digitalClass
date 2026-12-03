import { useState } from 'react'
import { CHILD_SUBJECTS } from '../data/parentMockData'
import type { ChildProfile } from '../types/parent.types'
import { ParentPageHeader, ProgressBar, StatusPill } from '../components'

interface Props {
  childrenList: ChildProfile[]
  child: ChildProfile
  onSelectChild: (id: string) => void
}

export default function ChildSubjectsSection({ childrenList, child, onSelectChild }: Props) {
  const [filter, setFilter] = useState<'ALL' | 'Needs Attention'>('ALL')
  const subjects = (CHILD_SUBJECTS[child.studentId] || []).filter(
    s => filter === 'ALL' || s.status === filter
  )

  return (
    <div className="p-stack">
      <ParentPageHeader
        title="Enrolled Subjects & Syllabus"
        subtitle="Inspect subject-wise attendance, internal continuous assessment marks, and syllabus coverage."
        childrenList={childrenList}
        selectedChildId={child.studentId}
        onSelectChild={onSelectChild}
        actions={
          <div className="p-segmented" role="group" aria-label="Filter subjects">
            <button type="button" className={filter === 'ALL' ? 'active' : ''} onClick={() => setFilter('ALL')}>All subjects</button>
            <button type="button" className={filter === 'Needs Attention' ? 'active' : ''} onClick={() => setFilter('Needs Attention')}>Needs attention</button>
          </div>
        }
      />

      <div className="dc-class-grid">
        {subjects.map(sub => (
          <article key={sub.id} className="dc-class-card">
            <div className="dc-class-banner">
              <small>{sub.code} · {sub.credits} Credits</small>
              <h3>{sub.name}</h3>
              <span>Instructor: {sub.teacherName}</span>
            </div>

            <div className="dc-class-body">
              <div className="p-row-title">
                <StatusPill label={sub.status} tone={sub.status === 'On Track' ? 'success' : 'warning'} />
              </div>

              <div className="p-subject-metrics">
                <div>
                  <small>Subject attendance</small>
                  <ProgressBar value={sub.attendancePercent} />
                </div>
                <div>
                  <small>Syllabus covered</small>
                  <ProgressBar value={sub.syllabusProgress} dangerBelow={30} />
                </div>
              </div>
            </div>

            <div className="dc-class-footer">
              <span className="text-xs">Internal: <strong>{sub.internalMarks} / {sub.internalMax}</strong></span>
              <a href={`mailto:${sub.teacherEmail}`} className="p-btn p-btn-ghost">Email instructor</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
