import DashboardOverview from '../common/DashboardOverview'
import dashboardData from './dashboardData'
import { boardFor } from '../shared/boards'
import { MissingSection, RoleBoard } from '../shared/RoleBoard'

export default function TeacherDashboard({ section = '' }: { section?: string }) {
  if (!section) return <DashboardOverview role="teacher" data={dashboardData} />
  const spec = boardFor('teacher', section === 'search' ? 'students' : section)
  if (!spec) return <MissingSection role="teacher" />
  if (section === 'search') {
    return <RoleBoard spec={{ ...spec, eyebrow: 'FACULTY · SEARCH', title: 'Search', subtitle: 'Sample students and classes in your teaching workspace.' }} />
  }
  return <RoleBoard spec={spec} />
}
