import DashboardOverview from '../common/DashboardOverview'
import dashboardData from './dashboardData'

export default function AdminDashboard() {
  return <DashboardOverview role="admin" data={dashboardData} />
}
