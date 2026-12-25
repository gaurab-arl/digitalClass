import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LogOut, X } from 'lucide-react'
import { menuFor } from '@/app/pages'
import { Avatar, IconButton } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import { cn } from '@/lib/format'
import { Logo } from './Logo'

export default function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { user, logout } = useAuth()
  const menu = menuFor(user!.role)
  const nav = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  // Long menus scroll, so keep the current page in view.
  useEffect(() => { void nav.current?.querySelector('[aria-current=page]')?.scrollIntoView({ block: 'nearest' }) }, [pathname])
  const groups = [...new Set(menu.map(item => item.menu!.group))]

  return (
    <>
      {open && <button type="button" aria-label="Close menu" onClick={onClose} className="fixed inset-0 z-30 bg-black/40 lg:hidden" />}
      <aside className={cn('no-print fixed inset-y-0 left-0 z-40 flex w-58 flex-col border-r border-line bg-surface max-lg:w-68', open ? 'translate-x-0' : 'max-lg:invisible max-lg:-translate-x-full')}>
        <div className="flex h-14 shrink-0 items-center justify-between px-3">
          <Logo to="/app" />
          <IconButton label="Close menu" className="lg:hidden" onClick={onClose}><X size={18} /></IconButton>
        </div>

        <nav ref={nav} aria-label="Main" className="thin-scroll min-h-0 flex-1 overflow-y-auto px-2 pb-3">
          {groups.map(group => (
            <div key={group} className="mb-3">
              {group && <h2 className="px-2 pt-1 pb-1 text-[13px] font-medium text-muted">{group}</h2>}
              <ul>
                {menu.filter(item => item.menu!.group === group).map(({ path, menu: entry }) => {
                  const Icon = entry!.icon
                  return (
                    <li key={path}>
                      <NavLink to={path ? `/app/${path}` : '/app'} end={!path} className={({ isActive }) => cn('flex min-h-8.5 items-center gap-2.5 rounded-lg px-2 text-sm', isActive ? 'bg-accent-soft font-semibold text-accent' : 'text-body hover:bg-sunk hover:text-ink')}>
                        <Icon size={17} strokeWidth={1.75} /> {entry!.label}
                      </NavLink>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-1 border-t border-line p-2">
          <Link to="/app/profile" className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg p-1.5 hover:bg-sunk">
            <Avatar name={user!.fullName} size="sm" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-medium text-ink">{user!.fullName}</span>
              <span className="block truncate text-[13px] text-muted">{user!.title}</span>
            </span>
          </Link>
          <IconButton label="Sign out" onClick={() => void logout()}><LogOut size={17} /></IconButton>
        </div>
      </aside>
    </>
  )
}
