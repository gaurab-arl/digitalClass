import type { LucideIcon } from 'lucide-react'

export type Metric = {
  label: string
  value: string
  change: string
  icon: LucideIcon
  tone: 'blue' | 'violet' | 'green' | 'amber'
}

export type ActivityItem = {
  title: string
  detail: string
  time: string
  icon: LucideIcon
}

export type DashboardData = {
  eyebrow: string
  heading: string
  description: string
  period: string
  metrics: Metric[]
  chartTitle: string
  chartLabel: string
  chartValues: number[]
  scheduleTitle: string
  schedule: { time: string; title: string; detail: string; state: string }[]
  actionTitle: string
  actionItems: ActivityItem[]
  notice: string
  image: string
}
