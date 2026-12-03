import { MissingSection, RoleBoard } from '../../../common/components/RoleBoard'
import {
  AiStudySpaceSection,
  ClassesSubjectsSection,
  CommunityAccountSection,
  OverviewSection,
  ResultsAttendanceExamsSection,
  StudyWorkSection,
} from './sections'
import type { AiToolKind } from './sections'
import './student.css'

const aiTools: AiToolKind[] = [
  'assistant',
  'roadmap',
  'planner',
  'quiz-generator',
  'exam-preparation',
  'performance',
  'notes',
]

export default function StudentDashboard({ section = '' }: { section?: string }) {
  if (!section) {
    return (
      <div className="student-workspace-container">
        <OverviewSection />
      </div>
    )
  }

  if (section === 'classes' || section === 'subjects') {
    return (
      <div className="student-workspace-container">
        <ClassesSubjectsSection mode={section} />
      </div>
    )
  }

  if (section === 'notes' || section === 'assignments' || section === 'tests' || section === 'quizzes' || section === 'back-subjects') {
    return (
      <div className="student-workspace-container">
        <StudyWorkSection kind={section} />
      </div>
    )
  }

  if (section === 'results' || section === 'attendance' || section === 'examinations') {
    return (
      <div className="student-workspace-container">
        <ResultsAttendanceExamsSection kind={section} />
      </div>
    )
  }

  if (section.startsWith('ai/')) {
    const tool = section.slice(3) as AiToolKind
    if (!aiTools.includes(tool)) return <MissingSection role="student" />
    return (
      <div className="student-workspace-container">
        <AiStudySpaceSection tool={tool} />
      </div>
    )
  }

  if (section === 'resources' || section === 'complaints' || section === 'feedback' || section === 'notifications' || section === 'profile') {
    return (
      <div className="student-workspace-container">
        <CommunityAccountSection kind={section} />
      </div>
    )
  }

  if (section === 'search') {
    return (
      <RoleBoard
        spec={{
          eyebrow: 'STUDENT · SEARCH',
          title: 'Search',
          subtitle: 'Sample classes, work, and notices from your semester.',
          rows: [
            { title: 'Data Structures · VI A', detail: 'Monday and Wednesday · Room 301', meta: 'Classes', status: 'Active' },
            { title: 'Binary search tree', detail: 'Assignment due tomorrow morning', meta: 'Work', status: 'Due soon' },
            { title: 'Mid-term result', detail: '42/50 published', meta: 'Results', status: 'Published' },
          ],
          asideTitle: 'Open a section for the full list.',
          asideBody: 'Assignments, attendance, and the AI study space each have their own page.',
          asideAction: { label: 'Open assignments', to: '/app/student/assignments' },
        }}
      />
    )
  }

  return <MissingSection role="student" />
}
