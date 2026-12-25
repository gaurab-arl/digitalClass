import type { ReactNode } from 'react'
import { cn, initials, words } from '@/lib/format'

/** A panel with a title bar. `flush` lets a table or list run edge to edge. */
export function Card({ title, note, action, className, flush, children }: { title?: string; /** A count or short fact beside the title. */ note?: string; action?: ReactNode; className?: string; flush?: boolean; children: ReactNode }) {
  return (
    <section className={cn('min-w-0 rounded-2xl border border-line bg-surface', className)}>
      {title && (
        <header className="flex min-h-12 flex-wrap items-center justify-between gap-x-3 border-b border-line px-4 py-1.5">
          <h2 className="text-[15px]">{title}{note && <span className="ml-2 font-normal text-muted">{note}</span>}</h2>
          {action}
        </header>
      )}
      <div className={flush ? undefined : 'p-4'}>{children}</div>
    </section>
  )
}

export function PageHeader({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <h1 className="text-2xl">{title}</h1>
        {description && <p className="mt-1 max-w-[72ch] text-muted">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  )
}

export type Tone = 'neutral' | 'accent' | 'good' | 'warn' | 'bad'
const tones: Record<Tone, string> = {
  neutral: 'bg-sunk text-body',
  accent: 'bg-accent-soft text-accent',
  good: 'bg-good-soft text-good',
  warn: 'bg-warn-soft text-warn',
  bad: 'bg-bad-soft text-bad',
}

export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cn('inline-flex min-h-5.5 items-center rounded-md px-2 text-[13px] font-medium whitespace-nowrap', tones[tone])}>{children}</span>
}

const statusTone: Record<string, Tone> = {
  active: 'good', paid: 'good', present: 'good', approved: 'good', enrolled: 'good', resolved: 'good', published: 'good', returned: 'good', current: 'good',
  pending: 'warn', partial: 'warn', late: 'warn', probation: 'warn', review: 'warn', in_progress: 'warn', invited: 'warn', due: 'warn', on_leave: 'warn', draft: 'warn', grading: 'warn',
  overdue: 'bad', absent: 'bad', rejected: 'bad', declined: 'bad', missing: 'bad', suspended: 'bad', deactivated: 'bad', inactive: 'bad', open: 'bad',
  turned_in: 'accent', scheduled: 'accent', upcoming: 'accent', assigned: 'neutral',
}
const dot: Record<Tone, string> = { neutral: 'bg-muted', accent: 'bg-accent-solid', good: 'bg-good', warn: 'bg-[#c98207]', bad: 'bg-bad' }
/** A status is always written out. The dot only helps the eye find it in a column. */
export const Status = ({ value }: { value: string }) => <span className="inline-flex items-center gap-2 whitespace-nowrap text-ink"><span aria-hidden className={cn('size-2 rounded-full', dot[statusTone[value] ?? 'neutral'])} />{words(value)}</span>

export function Avatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' | 'lg' }) {
  const box = { sm: 'size-7 text-[11px]', md: 'size-8.5 text-xs', lg: 'size-14 text-lg' }[size]
  return <span aria-hidden className={cn('grid shrink-0 place-items-center rounded-full bg-line font-semibold text-ink', box)}>{initials(name)}</span>
}

export const Person = ({ name, detail }: { name: string; detail?: string }) => (
  <span className="flex min-w-0 items-center gap-2.5">
    <Avatar name={name} size="sm" />
    <span className="min-w-0">
      <span className="block truncate font-medium text-ink">{name}</span>
      {detail && <span className="block truncate text-sm text-muted">{detail}</span>}
    </span>
  </span>
)

export function Bar({ value, tone = 'accent', label }: { value: number; tone?: Tone; label: string }) {
  const fill = { neutral: 'bg-muted', accent: 'bg-accent-solid', good: 'bg-good', warn: 'bg-warn', bad: 'bg-bad' }[tone]
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100} className="h-1.5 overflow-hidden rounded-full bg-line">
      <div className={cn('h-full rounded-full', fill)} style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  )
}

/** A row of figures sharing one panel, split by rules rather than boxed separately. */
export function Figures({ items }: { items: { label: string; value: string; note?: string; tone?: 'bad' | 'warn' | 'good' }[] }) {
  const text = { bad: 'text-bad', warn: 'text-warn', good: 'text-good' }
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
      {items.map(item => (
        <div key={item.label} className="flex flex-col bg-surface px-4 py-3">
          <dt className="text-sm text-muted">{item.label}</dt>
          <dd className={cn('text-xl font-semibold tabular-nums', item.tone ? text[item.tone] : 'text-ink')}>{item.value}</dd>
          {item.note && <dd className="text-sm text-muted">{item.note}</dd>}
        </div>
      ))}
    </dl>
  )
}

export function Empty({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="px-4 py-8 text-center">
      <p className="font-semibold text-ink">{title}</p>
      {children && <p className="mx-auto mt-1 max-w-[52ch] text-muted">{children}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  )
}

export function Skeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading" className="grid gap-2 p-1">
      {Array.from({ length: rows }, (_, index) => <div key={index} className="h-10 animate-pulse rounded-xl bg-line/60" />)}
    </div>
  )
}

export function Problem({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-bad-soft px-4 py-3 text-bad">
      <span className="font-medium">{message}</span>
      {onRetry && <button type="button" onClick={onRetry} className="font-semibold underline underline-offset-4">Try again</button>}
    </div>
  )
}

/** Handles the loading and failed states of a query, then renders its data. */
export function Load<T>({ query, rows, children }: { query: { data: T | undefined; error: { message: string } | null; refetch: () => unknown }; rows?: number; children: (data: T) => ReactNode }) {
  if (query.data !== undefined) return <>{children(query.data)}</>
  if (query.error) return <Problem message={query.error.message} onRetry={() => void query.refetch()} />
  return <Skeleton rows={rows} />
}
