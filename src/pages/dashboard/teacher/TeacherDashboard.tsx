import DashboardOverview from '../common/DashboardOverview'
import dashboardData from './dashboardData'

export default function TeacherDashboard() {
  return <DashboardOverview role="teacher" data={dashboardData} />
}
