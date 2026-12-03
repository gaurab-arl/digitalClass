import type { ReactElement } from 'react'
import { useHodWorkspace } from '../hooks/useHodWorkspace'
import { MissingSection } from '../../../../common/components/RoleBoard'
import HodOverview from '../sections/HodOverview'
import { AttendanceWatchSection, CircularsReportsSection, CoverageSection, FacultyLoadSection, HodAccountSection, TimetableSection } from '../sections/GovernanceSections'

export default function HodRoutes({ section = '', onNavigate }: { section?: string; onNavigate?: (section: string) => void }) {
  const workspace = useHodWorkspace()
  const overview = <HodOverview workspace={workspace} open={path => onNavigate?.(path)} />
  const pages: Record<string, ReactElement> = {
    '': overview,
    'department': overview,
    'teachers': <FacultyLoadSection workspace={workspace} />, 'teacher-assignment': <FacultyLoadSection workspace={workspace} />,
    'faculty-load': <FacultyLoadSection workspace={workspace} />, 'subjects': <CoverageSection workspace={workspace} />,
    'coverage': <CoverageSection workspace={workspace} />, 'examinations': <CoverageSection workspace={workspace} />,
    'students': <AttendanceWatchSection workspace={workspace} />, 'attendance-watch': <AttendanceWatchSection workspace={workspace} />,
    'routine': <TimetableSection workspace={workspace} />, 'timetable': <TimetableSection workspace={workspace} />,
    'announcements': <CircularsReportsSection workspace={workspace} />, 'reports': <CircularsReportsSection workspace={workspace} />,
    'circulars-reports': <CircularsReportsSection workspace={workspace} />,
    'profile': <HodAccountSection />, 'search': <AttendanceWatchSection workspace={workspace} />,
  }
  return pages[section] ?? <MissingSection role="hod" />
}
