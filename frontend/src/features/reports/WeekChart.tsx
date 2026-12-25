import { shortDay } from '@/lib/format'

/** Attendance by day. Bars start at zero so their heights compare honestly. */
export default function WeekChart({ data }: { data: { date: string; rate: number }[] }) {
  return (
    <figure>
      <ol className="flex h-52 items-end gap-2 sm:gap-4">
        {data.map(item => {
          const [weekday, ...date] = shortDay(item.date).replace(',', '').split(' ')
          return (
            <li key={item.date} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-1.5 text-center">
              <span className="text-sm font-semibold text-ink">{item.rate}%</span>
              <span aria-hidden className="mx-auto w-full max-w-14 rounded-t-lg bg-accent-solid" style={{ height: `${item.rate * 0.65}%` }} />
              <span className="text-[13px] text-muted">{weekday}<span className="block max-sm:hidden">{date.join(' ')}</span></span>
            </li>
          )
        })}
      </ol>
      <figcaption className="sr-only">Share of students present on each of the last teaching days</figcaption>
    </figure>
  )
}
