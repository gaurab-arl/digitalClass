interface StudentStatCardProps {
  label: string
  value: string | number
  meta?: string
}

export default function StudentStatCard({ label, value, meta }: StudentStatCardProps) {
  return (
    <article className="metric-card">
      <div className="metric-label">{label}</div>
      <strong className="metric-value">{value}</strong>
      {meta && <small>{meta}</small>}
    </article>
  )
}
