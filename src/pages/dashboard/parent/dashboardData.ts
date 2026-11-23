import { Bell, CalendarDays, ChartNoAxesCombined, CheckSquare, ClipboardList, Mail } from 'lucide-react'
import { dashboardImages } from '../common/dashboardImages'
import type { DashboardData } from '../common/types'

const dashboardData: DashboardData = {
  eyebrow: 'FAMILY VIEW · STUDENT: AARAV ARYAL',
  heading: 'A clear view of the school week',
  description: 'Aarav’s learning, attendance and upcoming commitments.',
  period: 'Fall semester 2026',
  image: dashboardImages.student,
  chartTitle: 'Academic progress',
  chartLabel: 'Current semester average',
  metrics: [
    { label: 'Semester average', value: '84.6%', change: 'Up 2.4% this term', icon: ChartNoAxesCombined, tone: 'blue' },
    { label: 'Attendance', value: '92%', change: 'On track this semester', icon: CalendarDays, tone: 'green' },
    { label: 'Upcoming work', value: '04', change: 'Next deadline tomorrow', icon: ClipboardList, tone: 'amber' },
    { label: 'Teacher updates', value: '02', change: 'One message to review', icon: Bell, tone: 'violet' },
  ],
  chartValues: [51, 56, 63, 61, 70, 68, 74, 79, 77, 83, 80, 87],
  scheduleTitle: 'Coming up at school',
  schedule: [
    { time: 'Nov 24', title: 'Data Structures Quiz', detail: 'Computer Science · Semester VI', state: 'Tomorrow' },
    { time: 'Nov 25', title: 'Neural Networks notes', detail: 'Artificial Intelligence', state: 'Due this week' },
    { time: 'Nov 28', title: 'Parent–teacher check-in', detail: 'With Ms. Maya Shrestha · Online', state: 'Scheduled' },
  ],
  actionTitle: 'Recent updates',
  actionItems: [
    { title: 'Class teacher shared a note', detail: 'Aarav is contributing well in group discussions.', time: 'Today', icon: Mail },
    { title: 'Assignment received', detail: 'Web Development · Portfolio draft', time: 'Yesterday', icon: CheckSquare },
    { title: 'Attendance summary is ready', detail: 'Computer Science · October report', time: 'Nov 20', icon: CalendarDays },
  ],
  notice: 'Aarav is maintaining a steady routine. A short review session before the Data Structures quiz may help.',
}

export default dashboardData
