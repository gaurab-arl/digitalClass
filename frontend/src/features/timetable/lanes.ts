import { toMinutes } from '@/lib/format'
import type { Slot } from '@/types'

type Placed = { slot: Slot; lane: number; count: number }

/** Classes that share a time are drawn side by side instead of on top of each other. */
export function lanes(slots: Slot[]): Placed[] {
  const placed: Placed[] = []
  let group: Placed[] = []
  let groupEnd = 0
  const close = () => {
    const count = Math.max(0, ...group.map(item => item.lane + 1))
    for (const item of group) item.count = count
    group = []
  }
  for (const slot of [...slots].sort((a, b) => a.start.localeCompare(b.start))) {
    if (toMinutes(slot.start) >= groupEnd) close()
    let lane = 0
    while (group.some(item => item.lane === lane && toMinutes(item.slot.end) > toMinutes(slot.start))) lane++
    const item = { slot, lane, count: 1 }
    group.push(item)
    placed.push(item)
    groupEnd = Math.max(groupEnd, toMinutes(slot.end))
  }
  close()
  return placed
}
