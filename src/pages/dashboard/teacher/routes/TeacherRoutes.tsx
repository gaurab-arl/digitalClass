import { MissingSection } from '../../../../common/components/RoleBoard'
import type { ReactElement } from 'react'
import { useTeacherWorkspace } from '../hooks/useTeacherWorkspace'
import { AttendanceSection, ClassNotesSection, ClassesSection, GradingSection, LessonsSection, TeacherAccountSection } from '../sections/ClassroomSections'
import TeacherOverview from '../sections/TeacherOverview'

export default function TeacherRoutes({ section = '', onNavigate }: { section?: string; onNavigate?: (section: string) => void }) {
  const workspace = useTeacherWorkspace()
  const pages: Record<string, ReactElement> = {
    '': <TeacherOverview workspace={workspace} open={path => onNavigate?.(path)} />,
    'classes': <ClassesSection workspace={workspace} />, 'subjects': <ClassesSection workspace={workspace} />,
    'students': <AttendanceSection workspace={workspace} />, 'attendance': <AttendanceSection workspace={workspace} />,
    'assignments': <GradingSection workspace={workspace} />, 'tests': <GradingSection workspace={workspace} />,
    'quizzes': <GradingSection workspace={workspace} />, 'results': <GradingSection workspace={workspace} />, 'grading': <GradingSection workspace={workspace} />,
    'lessons': <LessonsSection workspace={workspace} />, 'notes': <ClassNotesSection workspace={workspace} />,
    'announcements': <ClassNotesSection workspace={workspace} />, 'class-notes': <ClassNotesSection workspace={workspace} />,
    'profile': <TeacherAccountSection />, 'search': <ClassesSection workspace={workspace} />,
  }
  return pages[section] ?? <MissingSection role="teacher" />
}
