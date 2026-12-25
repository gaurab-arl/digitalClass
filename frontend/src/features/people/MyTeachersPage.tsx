import { Mail, Phone } from 'lucide-react'
import { Avatar, Empty, Load, PageHeader, buttonClass } from '@/components/ui'
import { useActiveStudent } from '@/features/auth/ActiveStudent'
import { useAuth } from '@/features/auth/AuthProvider'
import { firstName } from '@/lib/format'
import { useAll } from '@/lib/query'
import type { Teacher } from '@/types'

const contact = buttonClass({ variant: 'secondary', size: 'sm' })

export default function MyTeachersPage() {
  const { user } = useAuth()
  const { studentId, name } = useActiveStudent()
  const query = useAll<Teacher & { subject: string }>(studentId && `/students/${studentId}/teachers/`)
  const isParent = user!.role === 'parent'
  return (
    <>
      <PageHeader title={isParent ? `${firstName(name)}’s teachers` : 'Teachers'} description="Visit during office hours, or write first to agree on a time." />
      <Load query={query}>
        {() => query.items.length === 0 ? <Empty title="No teachers yet" /> : (
          <ul className="grid gap-4 md:grid-cols-2">
            {query.items.map(item => (
              <li key={item.id} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
                <Avatar name={item.fullName} />
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg">{item.fullName}</h2>
                  <p className="font-medium text-ink">{item.subject}</p>
                  <p className="mt-2 text-sm">{item.office}<br />{item.officeHours}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={`mailto:${item.email}`} className={contact}><Mail size={15} /> Email</a>
                    {isParent && <a href={`tel:${item.phone}`} className={contact}><Phone size={15} /> Call</a>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Load>
    </>
  )
}
