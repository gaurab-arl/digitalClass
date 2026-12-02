import { useMemo, useState } from 'react'
import { StudentEmptyState, StudentSearchFilter, StudentSectionHeader } from '../components'

export type StudyWorkKind = 'notes' | 'assignments' | 'tests' | 'quizzes' | 'back-subjects'

interface StudyTaskItem {
  id: string
  title: string
  subject: string
  dueOrDate: string
  status: 'Pending' | 'In progress' | 'Completed'
  notes?: string
}

const INITIAL_BY_KIND: Record<StudyWorkKind, StudyTaskItem[]> = {
  notes: [
    { id: 'N-1', title: 'Trees & Graph Traversals Summary', subject: 'Data Structures', dueOrDate: 'Updated Nov 20', status: 'Completed' },
    { id: 'N-2', title: 'Search Algorithms & Heuristics', subject: 'Artificial Intelligence', dueOrDate: 'Updated Nov 23', status: 'In progress' },
  ],
  assignments: [
    { id: 'A-1', title: 'Binary Search Tree Implementation', subject: 'Data Structures', dueOrDate: 'Due Nov 24, 10:00 AM', status: 'In progress' },
    { id: 'A-2', title: 'Database Normalization Worksheet', subject: 'Database Systems', dueOrDate: 'Due Dec 02, 11:59 PM', status: 'Pending' },
  ],
  tests: [
    { id: 'T-1', title: 'Mid-Term Assessment (Units 1–4)', subject: 'Data Structures', dueOrDate: 'Dec 14, 2026', status: 'Pending' },
  ],
  quizzes: [
    { id: 'Q-1', title: 'Weekly Quiz 05 · Recursion & Complexity', subject: 'Data Structures', dueOrDate: 'Due tomorrow, 10:00 AM', status: 'Pending' },
  ],
  'back-subjects': [
    { id: 'B-1', title: 'Numerical Methods (Backlog)', subject: 'Applied Mathematics', dueOrDate: 'Makeup cycle · Spring', status: 'In progress' },
  ],
}

const HEADINGS: Record<StudyWorkKind, { title: string; subtitle: string }> = {
  notes: { title: 'Notes', subtitle: 'Review and add personal study notes for your subjects.' },
  assignments: { title: 'Assignments', subtitle: 'Track homework tasks, due dates, and completion status.' },
  tests: { title: 'Tests', subtitle: 'View upcoming class and mid-term tests.' },
  quizzes: { title: 'Quizzes', subtitle: 'Check scheduled quizzes and mark items completed.' },
  'back-subjects': { title: 'Back subjects', subtitle: 'Monitor backlog subjects and preparation status.' },
}

export default function StudyWorkSection({ kind }: { kind: StudyWorkKind }) {
  const [items, setItems] = useState<StudyTaskItem[]>(INITIAL_BY_KIND[kind])
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [newTitle, setNewTitle] = useState('')
  const [newSubject, setNewSubject] = useState('Data Structures')
  const [newDate, setNewDate] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter(item => {
      const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter
      const matchesQuery =
        !q || item.title.toLowerCase().includes(q) || item.subject.toLowerCase().includes(q)
      return matchesStatus && matchesQuery
    })
  }, [items, query, statusFilter])

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!newTitle.trim()) return
    setItems(prev => [
      {
        id: `${kind}-${Date.now()}`,
        title: newTitle.trim(),
        subject: newSubject.trim() || 'General',
        dueOrDate: newDate.trim() || 'This week',
        status: 'Pending',
      },
      ...prev,
    ])
    setNewTitle('')
    setNewDate('')
  }

  function toggleComplete(id: string) {
    setItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, status: item.status === 'Completed' ? 'Pending' : 'Completed' }
          : item
      )
    )
  }

  const meta = HEADINGS[kind]

  return (
    <section className="page-stack">
      <StudentSectionHeader title={meta.title} subtitle={meta.subtitle} />

      <form className="surface-card student-form-grid" onSubmit={handleAdd}>
        <input
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
          placeholder={`Add ${meta.title.toLowerCase()} item…`}
        />
        <input
          value={newSubject}
          onChange={e => setNewSubject(e.target.value)}
          placeholder="Subject"
        />
        <input
          value={newDate}
          onChange={e => setNewDate(e.target.value)}
          placeholder="Due date or schedule"
        />
        <button type="submit" className="primary-button">Add item</button>
      </form>

      <div className="surface-card">
        <StudentSearchFilter
          query={query}
          onQueryChange={setQuery}
          placeholder="Filter by title or subject…"
          filterValue={statusFilter}
          onFilterChange={setStatusFilter}
          filterOptions={[
            { label: 'All statuses', value: 'ALL' },
            { label: 'Pending', value: 'Pending' },
            { label: 'In progress', value: 'In progress' },
            { label: 'Completed', value: 'Completed' },
          ]}
        />

        {filtered.length === 0 ? (
          <StudentEmptyState title="Nothing here yet" description="No items match your current filter." />
        ) : (
          <ul className="student-list">
            {filtered.map(item => (
              <li key={item.id} className="student-list-row">
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.subject} · {item.dueOrDate}</p>
                </div>
                <div className="student-row-actions">
                  <span>{item.status}</span>
                  <button type="button" className="plain-button" onClick={() => toggleComplete(item.id)}>
                    {item.status === 'Completed' ? 'Reopen' : 'Mark done'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
