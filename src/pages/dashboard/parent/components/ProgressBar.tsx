export default function ProgressBar({ value, dangerBelow = 75 }: { value: number; dangerBelow?: number }) {
  const clamped = Math.max(0, Math.min(100, value))
  const tone = clamped < dangerBelow ? 'danger' : clamped < dangerBelow + 10 ? 'warning' : 'success'
  return (
    <div className="p-progress-wrap" aria-label={`${clamped}%`}>
      <div className="p-progress-track">
        <div className={`p-progress-fill p-progress-${tone}`} style={{ width: `${clamped}%` }} />
      </div>
      <span className="p-progress-label">{clamped}%</span>
    </div>
  )
}
