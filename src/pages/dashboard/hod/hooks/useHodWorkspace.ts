import { useState } from 'react'
import { attendanceConcerns, coverage, facultyLoads, initialCirculars, timetableClashes } from '../data'

export function useHodWorkspace() {
  const [loads, setLoads] = useState(facultyLoads)
  const [coverageItems, setCoverageItems] = useState(coverage)
  const [circulars, setCirculars] = useState(initialCirculars)
  const confirmLoad = (id: string) => setLoads(items => items.map(item => item.id === id ? { ...item, confirmed: true } : item))
  const approvePaper = (id: string) => setCoverageItems(items => items.map(item => item.id === id ? { ...item, signOff: 'Approved' } : item))
  const publishCircular = (id: string) => setCirculars(items => items.map(item => item.id === id ? { ...item, status: 'Published' } : item))
  const addCircular = (title: string) => setCirculars(items => [{ id: `C-26-${items.length + 19}`, title, audience: 'Department faculty', date: 'Today', status: 'Draft' }, ...items])
  return { loads, coverageItems, circulars, attendanceConcerns, timetableClashes, confirmLoad, approvePaper, publishCircular, addCircular }
}
export type HodWorkspace = ReturnType<typeof useHodWorkspace>
