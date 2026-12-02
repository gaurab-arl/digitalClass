import DashboardOverview from '../common/DashboardOverview'
import dashboardData from './dashboardData'
import { boardFor } from '../shared/boards'
import { MissingSection, RoleBoard } from '../shared/RoleBoard'

export default function ParentDashboard({ section = '' }: { section?: string }) {
  if (!section) return <DashboardOverview role="parent" data={dashboardData} />
  const spec = boardFor('parent', section === 'search' ? 'student-overview' : section)
  if (!spec) return <MissingSection role="parent" />
  if (section === 'search') {
    return <RoleBoard spec={{ ...spec, eyebrow: 'FAMILY · SEARCH', title: 'Search', subtitle: 'Sample updates about Aarav’s school week.' }} />
  }
  return <RoleBoard spec={spec} />
}
