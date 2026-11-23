import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowUpRight, Bell, ChevronDown, Command, LogOut, Menu, Moon, Search,
  Settings2, Sparkles, Sun, X,
} from 'lucide-react'
import { demoProfileNames, imageAssets, navForRole, roleFromString, roleOptions } from '../data/platform'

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
  const navigation = useMemo(() => navForRole(role), [role])
  const roleLabel = roleOptions.find(option => option.id === role)?.label ?? 'Student'
  const groups = [...new Set(navigation.map(link => link.group))]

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
      {sidebarOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <aside className={`app-sidebar ${sidebarOpen ? 'app-sidebar-open' : ''}`}>
        <div className="sidebar-top">
          <Link className="product-brand" to="/">
            <span className="brand-symbol"><Sparkles size={18} /></span>
            <span>digital<span>class</span></span>
          </Link>
          <button className="icon-button mobile-sidebar-close" aria-label="Close navigation" onClick={() => setSidebarOpen(false)}><X size={18} /></button>
        </div>
        <label className="role-picker-label" htmlFor="active-role">Workspace</label>
        <div className="workspace-picker">
          <span className="workspace-mark"><Settings2 size={17} /></span>
          <select id="active-role" aria-label="Switch demo workspace" value={role} onChange={event => navigate(`/app/${event.target.value}`)}>
            {roleOptions.map(option => <option value={option.id} key={option.id}>{option.label} workspace</option>)}
          </select>
          <ChevronDown size={14} aria-hidden="true" />
        </div>
        <nav className="workspace-navigation" aria-label={`${roleLabel} navigation`}>
          {groups.map(group => (
            <section className="navigation-group" key={group}>
              <p>{group}</p>
              {navigation.filter(link => link.group === group).map(({ label, path, icon: Icon }) => {
                const to = path ? `/app/${role}/${path}` : `/app/${role}`
                const targetPath = `/app/${role}/${path}`
                return (
                  <NavLink
                    key={label}
                    to={to}
                    className={`navigation-link ${location.pathname === (path ? targetPath : `/app/${role}`) ? 'navigation-link-active' : ''}`}
                    end
                  >
                    <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
                    {path === 'assignments' && role === 'student' && <small>4</small>}
                  </NavLink>
                )
              })}
            </section>
          ))}
        </nav>
        <div className="sidebar-promo">
          <img src={imageAssets.group} alt="Students collaborating around a table" />
          <span>Learning works better together.</span>
          <Link to={`/app/${role}/resources`}>Browse resources <ArrowUpRight size={13} /></Link>
        </div>
        <div className="sidebar-account">
          <Link to={`/app/${role}/profile`} className="account-link">
            <span className="account-avatar">{displayName.split(' ').map(part => part[0]).slice(0, 2).join('')}</span>
            <span className="account-copy"><strong>{displayName}</strong><small>{roleLabel} · Demo workspace</small></span>
            <ChevronDown size={15} />
          </Link>
          <button className="sign-out-link" onClick={() => { localStorage.removeItem('digitalclass-name'); navigate('/login') }}>
            <LogOut size={14} /> Exit demo
          </button>
        </div>
      </aside>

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
