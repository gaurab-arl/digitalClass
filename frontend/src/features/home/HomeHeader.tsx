import type { ReactNode } from 'react'

/** Today's date and the one line that sums up the day, with the most used actions. */
export default function HomeHeader({ summary, children }: { summary: string; children?: ReactNode }) {
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
  return (
    <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div><h1 className="text-2xl">{today}</h1><p className="mt-0.5">{summary}</p></div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </header>
  )
}

/** Main work on the left, reference on the right. On a phone the work comes first. */
export function HomeColumns({ main, side }: { main: ReactNode; side: ReactNode }) {
  return (
    <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5">{main}</div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 md:max-xl:grid-cols-2">{side}</div>
    </div>
  )
}
