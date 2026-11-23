import { Link, NavLink, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ChevronDown, LogOut, Settings2, Sparkles, X } from 'lucide-react'
import { demoProfileNames, navForRole, roleFromString, roleOptions } from '../../../data/platform'
import { Logo } from "../../../pages/landingpage/NavFooter"
type DashNavProps = {
  open: boolean
  onClose: () => void
}

export default function DashNav({ open, onClose }: DashNavProps) {
  const { role: roleParam } = useParams()
  const role = roleFromString(roleParam)
  const location = useLocation()
  const navigate = useNavigate()
  const displayName = localStorage.getItem('digitalclass-name') || demoProfileNames[role]
  const navigation = navForRole(role)
  const roleLabel = roleOptions.find(option => option.id === role)?.label ?? 'Student'
  const groups = [...new Set(navigation.map(link => link.group))]

  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`app-sidebar ${open ? 'app-sidebar-open' : ''}`}>
        <div className="sidebar-top">
          <Logo />
          <button className="icon-button mobile-sidebar-close" aria-label="Close navigation" onClick={onClose}><X size={18} /></button>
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
                    <Icon size={17} strokeWidth={1.8} />
                    <span>{label}</span>
                    {path === 'assignments' && role === 'student' && <small>4</small>}
                  </NavLink>
                )
              })}
            </section>
          ))}
        </nav>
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
    </>
  )
}