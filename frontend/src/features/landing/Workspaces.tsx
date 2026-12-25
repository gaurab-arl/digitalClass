import { useState } from 'react'
import { cn } from '@/lib/format'
import { heading, lead, section } from './styles'

const roles = [
  { id: 'student', name: 'Student', text: 'Today’s classes, what is due, how many classes they can still miss, and the topics to revise next.' },
  { id: 'teacher', name: 'Teacher', text: 'Attendance from the class list, work waiting for a mark, and which topic each class finds hardest.' },
  { id: 'hod', name: 'Head of department', text: 'Leave, teaching loads and clashes to settle, with syllabus coverage measured against the term.' },
  { id: 'parent', name: 'Parent', text: 'Every child in one table, then the detail for whichever child they choose.' },
  { id: 'admin', name: 'Administrator', text: 'Applications, new accounts and help requests in one queue, with overdue fees beneath it.' },
]

/** Real screenshots of each role's home page. */
export default function Workspaces() {
  const [role, setRole] = useState(roles[0])
  return (
    <section id="roles" className="border-y border-line bg-canvas py-24 max-md:py-16">
      <div className={section}>
        <h2 className={`${heading} max-w-[22ch]`}>Everyone opens it to their own work</h2>
        <p className={lead}>The same records, shown as each person needs them. These are the actual home pages.</p>
        <div className="mt-8 grid gap-x-10 gap-y-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <div role="group" aria-label="Choose a role" className="flex flex-col max-lg:flex-row max-lg:flex-wrap max-lg:gap-x-5">
            {roles.map(item => (
              <button key={item.id} type="button" aria-pressed={item === role} onClick={() => setRole(item)} className={cn('py-2.5 text-left lg:border-b lg:border-line', item === role ? 'text-ink' : 'text-muted hover:text-ink')}>
                <span className={cn('block text-[17px] font-semibold', item === role && 'max-lg:underline max-lg:decoration-2 max-lg:underline-offset-6')}>{item.name}</span>
                {item === role && <span className="mt-1 block text-body max-lg:hidden">{item.text}</span>}
              </button>
            ))}
          </div>
          <p className="lg:hidden">{role.text}</p>
          <img src={`/images/product-${role.id}.webp`} width={1280} height={900} alt={`The ${role.name.toLowerCase()} home page. ${role.text}`} className="w-full rounded-2xl border border-line" />
        </div>
      </div>
    </section>
  )
}
