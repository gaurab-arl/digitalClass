import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/format'

const tab = (active: boolean) => cn('shrink-0 -mb-px border-b-2 px-0.5 pt-1 pb-2 font-medium', active ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink')
const row = 'thin-scroll mb-5 flex gap-5 overflow-x-auto border-b border-line'

/** Tabs that are pages: each has its own URL, so links and the back button work. */
export function LinkTabs({ items, label }: { items: { to: string; label: string }[]; label: string }) {
  return (
    <nav className={row} aria-label={label}>
      {items.map(item => <NavLink key={item.to} to={item.to} end className={({ isActive }) => tab(isActive)}>{item.label}</NavLink>)}
    </nav>
  )
}

/** Tabs that filter what is on the current page. */
export function Tabs<T extends string>({ items, value, onChange, label }: { items: { value: T; label: string; count?: number }[]; value: T; onChange: (value: T) => void; label: string }) {
  return (
    <div className={row} role="group" aria-label={label}>
      {items.map(item => (
        <button key={item.value} type="button" aria-pressed={item.value === value} onClick={() => onChange(item.value)} className={tab(item.value === value)}>
          {item.label}{item.count !== undefined && <span className="ml-1.5 text-sm text-muted">{item.count}</span>}
        </button>
      ))}
    </div>
  )
}
