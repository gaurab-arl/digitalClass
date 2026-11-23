import { BookOpen, CalendarDays, ClipboardCheck, MessageSquareWarning, UserRoundCheck, Users } from 'lucide-react'
import { dashboardImages } from '../common/dashboardImages'
import type { DashboardData } from '../common/types'

const dashboardData: DashboardData = {
  eyebrow: 'DEPARTMENT OFFICE · COMPUTER SCIENCE',
  heading: 'Department overview',
  description: 'A current view of teaching, attendance and academic progress.',
  period: 'Fall semester 2026',
  image: dashboardImages.group,
  chartTitle: 'Department performance',
  chartLabel: 'Average term results',
  metrics: [
    { label: 'Enrolled students', value: '428', change: 'Across 12 active sections', icon: Users, tone: 'blue' },
    { label: 'Teaching staff', value: '24', change: '2 assignments to confirm', icon: UserRoundCheck, tone: 'violet' },
    { label: 'Average attendance', value: '91.8%', change: 'Across the department', icon: CalendarDays, tone: 'green' },
    { label: 'Open academic issues', value: '07', change: '3 need review this week', icon: MessageSquareWarning, tone: 'amber' },
  ],
  chartValues: [71, 74, 70, 77, 78, 75, 82, 80, 84, 83, 87, 89],
  scheduleTitle: 'Department calendar',
  schedule: [
    { time: '09:30', title: 'Semester coordination', detail: 'Faculty meeting · Conference room', state: 'Today' },
    { time: '11:00', title: 'Curriculum review', detail: 'Subject allocation · Room 402', state: 'Today' },
    { time: '14:30', title: 'Academic progress review', detail: 'Section VI · Department office', state: 'Today' },
  ],
  actionTitle: 'Department follow-up',
  actionItems: [
    { title: 'Review subject allocation', detail: '2 subjects need a confirmed instructor', time: 'Priority', icon: BookOpen },
    { title: 'Attendance needs follow-up', detail: 'Section IV B · 6 students below threshold', time: 'Today', icon: CalendarDays },
    { title: 'Approve examination routine', detail: 'Semester VI · Draft ready for review', time: 'Nov 25', icon: ClipboardCheck },
  ],
  notice: 'Semester examination planning is underway. Two subject schedules are waiting for confirmation.',
}

export default dashboardData
