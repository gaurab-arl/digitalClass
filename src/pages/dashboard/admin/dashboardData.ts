import { Activity, CalendarDays, ClipboardList, GraduationCap, ShieldCheck, UserRoundCheck } from 'lucide-react'
import { dashboardImages } from '../common/dashboardImages'
import type { DashboardData } from '../common/types'

const dashboardData: DashboardData = {
  eyebrow: 'SCHOOL OPERATIONS · ADMINISTRATION',
  heading: 'System overview',
  description: 'Manage the people, academic structure and operations of your school.',
  period: 'School year 2026–27',
  image: dashboardImages.classroom,
  chartTitle: 'Platform activity',
  chartLabel: 'Monthly active accounts',
  metrics: [
    { label: 'Active learners', value: '2,480', change: 'Across 5 departments', icon: GraduationCap, tone: 'blue' },
    { label: 'Faculty members', value: '146', change: '12 departments', icon: UserRoundCheck, tone: 'violet' },
    { label: 'Open requests', value: '18', change: '6 awaiting assignment', icon: ClipboardList, tone: 'amber' },
    { label: 'System availability', value: '99.8%', change: 'Current school year', icon: Activity, tone: 'green' },
  ],
  chartValues: [48, 57, 55, 62, 70, 68, 74, 77, 80, 79, 88, 94],
  scheduleTitle: 'Administration calendar',
  schedule: [
    { time: '10:00', title: 'New faculty onboarding', detail: 'Academic operations · Meeting room 1', state: 'Today' },
    { time: '13:30', title: 'Semester structure review', detail: 'Academic office · Room 205', state: 'Today' },
    { time: '15:00', title: 'Support request triage', detail: 'Student services · Online', state: 'Today' },
  ],
  actionTitle: 'Operations queue',
  actionItems: [
    { title: 'Assign 6 incoming support requests', detail: 'Student services · Unassigned', time: 'Priority', icon: ClipboardList },
    { title: 'Review department access', detail: '2 staff accounts pending approval', time: 'Today', icon: ShieldCheck },
    { title: 'Academic calendar update', detail: 'Semester dates ready for publishing', time: 'Nov 25', icon: CalendarDays },
  ],
  notice: 'Two faculty accounts are awaiting approval. Review account access before the next teaching week.',
}

export default dashboardData
