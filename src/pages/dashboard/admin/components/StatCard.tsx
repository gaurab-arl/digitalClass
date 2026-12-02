interface StatCardProps {
  label: string
  value: string | number
  change?: string
}

export default function StatCard({ label, value, change }: StatCardProps) {
  return (
    <article className="metric-card">
      <div className="metric-label">{label}</div>
      <strong className="metric-value">{value}</strong>
      {change && <small>{change}</small>}
    </article>
  )
}
