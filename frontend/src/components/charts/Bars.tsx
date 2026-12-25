import { cn } from '@/lib/format'

const buckets = ['Below 40', '40 to 59', '60 to 74', '75 to 89', '90 and up']

/** How many students fall in each band of marks. */
export function Spread({ counts }: { counts: number[] }) {
  const most = Math.max(...counts, 1)
  return (
    <ol className="flex h-28 items-end gap-1.5" aria-label="Students by average mark">
      {counts.map((count, index) => (
        <li key={buckets[index]} title={`${buckets[index]}%: ${count}`} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center text-xs">
          <span className="font-semibold text-ink">{count || ''}</span>
          <span aria-hidden className={cn('mx-auto w-full max-w-10 rounded-t', index < 2 ? 'bg-c2' : 'bg-c1')} style={{ height: count ? `${(count / most) * 62}%` : 2 }} />
          <span className="mt-1 text-muted">{['0–39', '40–59', '60–74', '75–89', '90+'][index]}</span><span className="sr-only">{buckets[index]}%: {count} students</span>
        </li>
      ))}
    </ol>
  )
}

export type Share = { label: string; value: number; colour: string; display?: string }
/** Parts of a whole on one line, with every part named below. */
export function ShareBar({ items, label }: { items: Share[]; label: string }) {
  const total = items.reduce((sum, item) => sum + item.value, 0) || 1
  return (
    <div>
      <div role="img" aria-label={`${label}: ${items.map(item => `${item.label} ${item.display ?? item.value}`).join(', ')}`} className="flex h-5 gap-0.5 overflow-hidden rounded-lg">
        {items.filter(item => item.value).map(item => <span key={item.label} title={`${item.label}: ${item.display ?? item.value}`} style={{ width: `${(100 * item.value) / total}%`, background: item.colour }} />)}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        {items.map(item => <li key={item.label} className="flex items-center gap-2 text-sm"><span aria-hidden className="size-2.5 rounded-full" style={{ background: item.colour }} />{item.label}<b className="font-semibold text-ink">{item.display ?? item.value}</b></li>)}
      </ul>
    </div>
  )
}
