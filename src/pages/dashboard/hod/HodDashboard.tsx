import DashboardOverview from '../common/DashboardOverview'
import dashboardData from './dashboardData'

export default function HodDashboard() {
  return <DashboardOverview role="hod" data={dashboardData} />
}
