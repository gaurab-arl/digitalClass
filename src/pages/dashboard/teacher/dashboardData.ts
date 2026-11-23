import { CalendarDays, ClipboardCheck, FileText, NotebookPen, School, Users } from 'lucide-react'
import { dashboardImages } from '../common/dashboardImages'
import type { DashboardData } from '../common/types'

const dashboardData: DashboardData = {
  eyebrow: 'FACULTY WORKSPACE · COMPUTER SCIENCE',
  heading: 'Good morning, Maya',
  description: 'Your classes and the next decisions on your list.',
  period: 'Fall semester 2026',
  image: dashboardImages.classroom,
  chartTitle: 'Class performance',
  chartLabel: 'Average assessment score',
  metrics: [
    { label: 'Classes today', value: '03', change: 'Next class at 9:00 AM', icon: School, tone: 'blue' },
    { label: 'Students', value: '86', change: 'Across 3 active classes', icon: Users, tone: 'violet' },
    { label: 'To review', value: '12', change: '8 submissions · 4 quizzes', icon: ClipboardCheck, tone: 'amber' },
    { label: 'Average attendance', value: '94%', change: 'Across your classes', icon: CalendarDays, tone: 'green' },
  ],
  chartValues: [64, 72, 68, 74, 71, 79, 76, 82, 77, 86, 83, 89],
  scheduleTitle: 'Your teaching schedule',
  schedule: [
    { time: '09:00', title: 'Data Structures · VI A', detail: 'Lecture · Block A, Room 301', state: 'Up next' },
    { time: '11:00', title: 'Programming Fundamentals', detail: 'Lab · Computer Lab 2', state: 'Upcoming' },
    { time: '14:00', title: 'Artificial Intelligence · VI B', detail: 'Seminar · Block B, Room 204', state: 'Upcoming' },
  ],
  actionTitle: 'Teaching desk',
  actionItems: [
    { title: 'Review 8 student submissions', detail: 'Data Structures · Assignment 04', time: 'Today', icon: FileText },
    { title: 'Publish quiz results', detail: 'Artificial Intelligence · Section VI B', time: 'Today', icon: ClipboardCheck },
    { title: 'Approve revised lesson notes', detail: 'Web Development · Semester VI', time: 'Nov 24', icon: NotebookPen },
  ],
  notice: 'Three students in Data Structures may benefit from an additional tutorial this week.',
}

export default dashboardData
