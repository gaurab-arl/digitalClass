import { useAll } from '@/lib/query'
import type { Classroom } from '@/types'

/** The student's subjects, for the pickers in this feature. */
export function useSubjects() {
  const classes = useAll<Classroom>('/classes/')
  return classes.items.map(item => ({ value: item.name, label: item.name }))
}
