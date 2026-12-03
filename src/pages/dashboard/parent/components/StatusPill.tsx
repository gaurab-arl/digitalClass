type Tone = 'success' | 'warning' | 'danger' | 'neutral' | 'info'

export default function StatusPill({ label, tone = 'neutral' }: { label: string; tone?: Tone }) {
  return <span className={`p-badge p-badge-${tone}`}>{label}</span>
}
