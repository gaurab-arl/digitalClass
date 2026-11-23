import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowUpRight, Bell, Command, Menu, Moon, Search, Sun,
} from 'lucide-react'
import { demoProfileNames, roleFromString } from '../../data/platform'
import DashNav from './dashNav/DashNav'

export default function AppShell() {
  const { role: roleParam } = useParams()
  const role = roleFromString(roleParam)
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('digitalclass-theme') === 'dark')
  const displayName = localStorage.getItem('digitalclass-name') || demoProfileNames[role]
  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
    localStorage.setItem('digitalclass-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  useEffect(() => {
    setSidebarOpen(false)
    setShowNotifications(false)
    setSearch('')
  }, [location.pathname])

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = search.trim()
    if (query) navigate(`/app/${role}/search?q=${encodeURIComponent(query)}`)
  }

  return (
    <div className="app-shell">
      <DashNav open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="app-main">
        <header className="app-topbar">
          <button className="icon-button mobile-menu-button" aria-label="Open navigation" onClick={() => setSidebarOpen(true)}><Menu size={19} /></button>
          <form className="global-search" role="search" onSubmit={submitSearch}>
            <Search size={16} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search anything in your workspace…" aria-label="Search workspace" />
            <kbd><Command size={11} /> K</kbd>
          </form>
          <div className="topbar-actions">
            <span className="academic-period">Fall semester <b>2026</b></span>
            <span className="topbar-separator" />
            <div className="notification-anchor">
              <button className={`icon-button topbar-icon ${showNotifications ? 'icon-button-selected' : ''}`} aria-label="Notifications" aria-expanded={showNotifications} onClick={() => setShowNotifications(!showNotifications)}>
                <Bell size={18} /><span className="notification-indicator" />
              </button>
              {showNotifications && <section className="notification-menu">
                <header><strong>Recent notifications</strong><span>2 new</span></header>
                <article><span className="notification-menu-dot" /><div><strong>Data Structures Quiz</strong><p>Due tomorrow at 10:00 AM.</p></div></article>
                <article><span className="notification-menu-dot notification-menu-dot-blue" /><div><strong>Class announcement</strong><p>Room 204 has been updated.</p></div></article>
                <Link to={`/app/${role}/notifications`}>Open notifications <ArrowUpRight size={13} /></Link>
              </section>}
            </div>
            <button className="icon-button topbar-icon theme-button" aria-label={`Switch to ${darkMode ? 'light' : 'dark'} theme`} onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link to={`/app/${role}/profile`} className="topbar-account"><span className="account-avatar">{displayName.split(' ').map(part => part[0]).slice(0, 2).join('')}</span><span>{displayName.split(' ')[0]}</span></Link>
          </div>
        </header>
        <main className="workspace-content"><Outlet /></main>
      </div>
    </div>
  )
}
