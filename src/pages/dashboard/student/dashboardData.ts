import { BookOpen, CalendarDays, ChartNoAxesCombined, ClipboardCheck, ClipboardList, FileText, NotebookPen } from 'lucide-react'
import { dashboardImages } from '../common/dashboardImages'
import type { DashboardData } from '../common/types'

const dashboardData: DashboardData = {
  eyebrow: 'MONDAY · SEMESTER VI',
  heading: 'Good morning, Gaurab',
  description: 'Your week at a glance. Pick up where you left off.',
  period: 'Fall semester 2026',
  image: dashboardImages.student,
  chartTitle: 'Learning progress',
  chartLabel: 'Overall course completion',
  metrics: [
    { label: 'Enrolled subjects', value: '06', change: 'Across this semester', icon: BookOpen, tone: 'blue' },
    { label: 'Attendance', value: '92%', change: '3% above requirement', icon: CalendarDays, tone: 'green' },
    { label: 'Due this week', value: '04', change: 'Next: tomorrow at 10 AM', icon: ClipboardList, tone: 'amber' },
    { label: 'Semester average', value: '84.6%', change: 'Up 2.4% this term', icon: ChartNoAxesCombined, tone: 'violet' },
  ],
  chartValues: [47, 58, 52, 69, 64, 77, 73, 86, 80, 94, 89, 100],
  scheduleTitle: 'Today’s classes',
  schedule: [
    { time: '08:00', title: 'Artificial Intelligence', detail: 'Lecture · Block B, Room 204', state: 'In progress' },
    { time: '10:00', title: 'Data Structures', detail: 'Practical · Lab 3', state: 'Up next' },
    { time: '13:00', title: 'Web Development', detail: 'Lecture · Block C, Room 108', state: 'Upcoming' },
  ],
  actionTitle: 'What needs your attention',
  actionItems: [
    { title: 'Data Structures Quiz', detail: 'Computer Science · Due tomorrow, 10:00 AM', time: 'Tomorrow', icon: ClipboardCheck },
    { title: 'Neural Networks notes', detail: 'Artificial Intelligence · Continue your notes', time: 'Nov 25', icon: NotebookPen },
    { title: 'Portfolio assignment', detail: 'Web Development · Submission open', time: 'Nov 27', icon: FileText },
  ],
  notice: 'Your AI study guide suggests a 20-minute review of tree traversal before tomorrow’s quiz.',
}

export default dashboardData
