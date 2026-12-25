import { Link } from 'react-router-dom'
import { cn } from '@/lib/format'

export function Logo({ to = '/', light }: { to?: string; light?: boolean }) {
  return (
    <Link to={to} aria-label="DigitalClass home" className="brand inline-flex items-center gap-2">
      <span className="grid size-8 place-items-center rounded-lg bg-white"><img src="/images/logo-mark.png" alt="" className="w-7" /></span>
      <span className={cn('font-display text-lg font-semibold', light ? 'text-white' : 'text-ink')}>DigitalClass</span>
    </Link>
  )
}
