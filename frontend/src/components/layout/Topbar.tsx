import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bell, Menu, Moon, Search, Sun } from 'lucide-react'
import { menuFor } from '@/app/pages'
import { Avatar, Button, Empty, IconButton, Modal } from '@/components/ui'
import { useActiveStudent } from '@/features/auth/ActiveStudent'
import { useAuth } from '@/features/auth/AuthProvider'
import { ago, cn, firstName } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { Alert, Classroom, Student, TodoItem } from '@/types'

export default function Topbar({ onMenu }: { onMenu: () => void }) {
  const { user } = useAuth()
  const [searching, setSearching] = useState(false)
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    try { localStorage.setItem('dc-theme', dark ? 'dark' : 'light') } catch { /* private mode */ }
  }, [dark])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearching(true) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="no-print sticky top-0 z-20 flex h-14 items-center gap-2 border-b border-line bg-surface px-4 sm:px-6">
      <IconButton label="Open menu" className="lg:hidden" onClick={onMenu}><Menu size={20} /></IconButton>
      <button type="button" onClick={() => setSearching(true)} className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-lg border border-line px-3 text-muted hover:border-muted sm:max-w-80">
        <Search size={16} /> <span className="truncate">Search</span>
        <kbd className="ml-auto font-sans text-[13px] max-sm:hidden">Ctrl K</kbd>
      </button>
      <div className="ml-auto flex items-center gap-1">
        {user!.role === 'parent' && <ChildSwitch />}
        <IconButton label={dark ? 'Use light theme' : 'Use dark theme'} onClick={() => setDark(!dark)}>{dark ? <Sun size={19} /> : <Moon size={19} />}</IconButton>
        <Notifications />
        <Link to="/app/profile" aria-label="Your profile" className="rounded-full max-sm:hidden"><Avatar name={user!.fullName} /></Link>
      </div>
      {searching && <SearchDialog onClose={() => setSearching(false)} />}
    </header>
  )
}

function ChildSwitch() {
  const { user } = useAuth()
  const { studentId, choose } = useActiveStudent()
  return (
    <select aria-label="Choose a child" value={studentId ?? ''} onChange={event => choose(event.target.value)} className="h-9 rounded-lg border border-line bg-surface px-2 font-medium text-ink">
      {user!.children.map(child => <option key={child.id} value={child.id}>{firstName(child.fullName)}</option>)}
    </select>
  )
}

function Notifications() {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const { items } = useAll<Alert>('/notifications/')
  const { send } = useSend()
  const unread = items.filter(item => !item.read).length

  useEffect(() => {
    if (!open) return
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !box.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', close) }
  }, [open])

  return (
    <div ref={box} className="relative">
      <IconButton label={unread ? `Notifications, ${unread} unread` : 'Notifications'} aria-expanded={open} onClick={() => setOpen(!open)}>
        <Bell size={19} />
        {unread > 0 && <span className="absolute top-0 right-0 grid h-4 min-w-4 place-items-center rounded-full bg-bad px-1 text-[11px] font-semibold text-surface">{unread}</span>}
      </IconButton>
      {open && (
        <div className="absolute top-10 right-0 w-[min(360px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-line bg-surface shadow-lift">
          <div className="flex items-center justify-between px-4 py-3">
            <h2>Notifications</h2>
            {unread > 0 && <Button variant="quiet" size="sm" onClick={() => void send('POST', '/notifications/read-all/')}>Mark all read</Button>}
          </div>
          <ul className="thin-scroll max-h-80 overflow-y-auto">
            {items.slice(0, 6).map(item => (
              <li key={item.id}>
                <Link to={item.link} className={cn('block border-t border-line px-4 py-3 hover:bg-sunk', !item.read && 'bg-accent-soft/60')} onClick={() => { setOpen(false); if (!item.read) void send('PATCH', `/notifications/${item.id}/`, { read: true }) }}>
                  <span className="block font-semibold text-ink">{item.title}</span>
                  <span className="block text-sm">{item.body}</span>
                  <span className="text-[13px] text-muted">{ago(item.createdAt)}</span>
                </Link>
              </li>
            ))}
            {items.length === 0 && <li className="border-t border-line px-4 py-6 text-center">You’re all caught up.</li>}
          </ul>
          <Link to="/app/notifications" onClick={() => setOpen(false)} className="block border-t border-line px-4 py-3 text-center font-semibold text-accent hover:bg-sunk">See all</Link>
        </div>
      )}
    </div>
  )
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const { user } = useAuth()
  const { studentId } = useActiveStudent()
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const staff = ['teacher', 'hod', 'admin'].includes(user!.role)
  const classes = useAll<Classroom>('/classes/')
  const work = useAll<TodoItem>(studentId ? `/students/${studentId}/todo/` : null)
  const students = useAll<Student>(staff && text.trim().length > 1 ? '/students/' : null, { search: text, pageSize: 6 })

  const query = text.trim().toLowerCase()
  const match = (value: string) => value.toLowerCase().includes(query)
  const results = [
    ...menuFor(user!.role).filter(page => match(page.menu!.label)).map(page => ({ to: `/app/${page.path}`, title: page.menu!.label, kind: 'Page' })),
    ...classes.items.filter(item => match(`${item.name} ${item.subjectCode}`)).map(item => ({ to: `/app/classes/${item.id}`, title: `${item.name}, ${item.section}`, kind: 'Class' })),
    ...work.items.filter(item => match(item.work.title)).map(item => ({ to: `/app/classes/${item.work.classId}/work/${item.work.id}`, title: item.work.title, kind: 'Coursework' })),
    ...(query.length > 1 ? students.items : []).map(item => ({ to: `/app/students/${item.id}`, title: item.fullName, kind: 'Student' })),
  ].slice(0, query ? 12 : 6)

  const open = (to: string) => { onClose(); navigate(to) }

  return (
    <Modal title="Search" onClose={onClose}>
      <form onSubmit={event => { event.preventDefault(); if (results[0]) open(results[0].to) }}>
        <input autoFocus type="search" aria-label="Search" value={text} onChange={event => setText(event.target.value)} placeholder={staff ? 'Classes, students or pages' : 'Classes, coursework or pages'} className="min-h-10 w-full rounded-lg border border-line bg-surface px-3 text-ink focus:border-accent focus:outline-none" />
      </form>
      <ul className="mt-3 min-h-52">
        {results.map(result => (
          <li key={result.kind + result.to}>
            <button type="button" onClick={() => open(result.to)} className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left hover:bg-sunk">
              <span className="truncate font-medium text-ink">{result.title}</span><span className="text-sm text-muted">{result.kind}</span>
            </button>
          </li>
        ))}
        {query && results.length === 0 && <Empty title="No matches">Try a shorter word or a subject code.</Empty>}
      </ul>
    </Modal>
  )
}
