import DashboardOverview from '../common/DashboardOverview'
import dashboardData from './dashboardData'
import { boardFor } from '../shared/boards'
import { MissingSection, RoleBoard } from '../shared/RoleBoard'

export default function HodDashboard({ section = '' }: { section?: string }) {
  if (!section) return <DashboardOverview role="hod" data={dashboardData} />
  const spec = boardFor('hod', section === 'search' ? 'department' : section)
  if (!spec) return <MissingSection role="hod" />
  if (section === 'search') {
    return <RoleBoard spec={{ ...spec, eyebrow: 'DEPARTMENT · SEARCH', title: 'Search', subtitle: 'Sample department records you can open from the sidebar.' }} />
  }
  return <RoleBoard spec={spec} />
}
