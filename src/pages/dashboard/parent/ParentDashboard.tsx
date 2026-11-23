import DashboardOverview from '../common/DashboardOverview'
import dashboardData from './dashboardData'

export default function ParentDashboard() {
  return <DashboardOverview role="parent" data={dashboardData} />
}
