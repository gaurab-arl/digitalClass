import { Empty, Load, PageHeader } from '@/components/ui'
import { heading } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { RolePermission } from '@/types'

export default function RolesPage() {
  const query = useAll<RolePermission>('/roles/')
  const { send, pending } = useSend()
  const toggle = (role: RolePermission, name: string, value: boolean) => void send('PUT', `/roles/${role.role}/`, { permissions: { ...role.permissions, [name]: value } }, `${role.label} updated`)
  return (
    <>
      <PageHeader title="Roles" description="What each kind of account can do. Administrators always keep full access." />
      <Load query={query}>
        {() => query.items.length === 0 ? <Empty title="No roles" /> : (
          <div className="thin-scroll overflow-x-auto rounded-2xl border border-line bg-surface">
            <table className="w-full text-[15px]">
              <caption className="sr-only">Permissions for each role</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-4 py-3 text-left text-sm font-semibold text-muted">Permission</th>
                  {query.items.map(role => <th key={role.role} scope="col" className="px-4 py-3 text-sm font-semibold text-ink">{role.label}</th>)}
                </tr>
              </thead>
              <tbody>
                {Object.keys(query.items[0].permissions).map(name => (
                  <tr key={name} className="border-b border-line last:border-0">
                    <th scope="row" className="px-4 py-3.5 text-left font-semibold whitespace-nowrap text-ink">{heading(name)}</th>
                    {query.items.map(role => (
                      <td key={role.role} className="px-4 text-center">
                        <input type="checkbox" aria-label={`${role.label}: ${heading(name)}`} checked={role.permissions[name]} disabled={role.role === 'admin' || pending} onChange={event => toggle(role, name, event.target.checked)} className="size-5 accent-accent-solid" />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Load>
    </>
  )
}
