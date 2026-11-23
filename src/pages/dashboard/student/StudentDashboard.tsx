import DashboardOverview from '../common/DashboardOverview'
import dashboardData from './dashboardData'

export default function StudentDashboard() {
  return <DashboardOverview role="student" data={dashboardData} />
}
