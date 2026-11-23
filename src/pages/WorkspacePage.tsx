import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Check,
  ChevronDown, ClipboardList, Clock3, FileDown, Plus, Search, Sparkles,
} from 'lucide-react'
import { dashboardData, demoProfileNames, imageAssets, pageRows, roleFromString, roleNavigation, roleOptions } from '../data/platform'
import type { DataRow } from '../data/platform'

function ProgressChart({ values }: { values: number[] }) {
  const width = 620
  const height = 172
  const points = values.map((value, index) => {
    const x = 12 + (index * (width - 24)) / (values.length - 1)
    const y = height - 12 - value * 1.28
    return `${x},${y}`
  }).join(' ')
  const area = `${points} ${width - 12},${height - 10} 12,${height - 10}`
  return (
    <svg className="progress-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Progress chart trending upward over twelve weeks">
      {[30, 70, 110, 150].map(y => <line key={y} x1="8" y1={y} x2={width - 8} y2={y} className="chart-grid-line" />)}
      <polygon points={area} className="chart-area" />
      <polyline points={points} className="chart-line" />
      {values.map((value, index) => {
        const x = 12 + (index * (width - 24)) / (values.length - 1)
        const y = height - 12 - value * 1.28
        return <circle key={`${value}-${index}`} cx={x} cy={y} r={index === values.length - 1 ? 4 : 2.5} className="chart-point" />
      })}
    </svg>
  )
}

function DashboardHome({ role }: { role: ReturnType<typeof roleFromString> }) {
  const data = dashboardData[role]
  const person = roleOptions.find(option => option.id === role)?.label ?? 'Student'
  const firstName = (localStorage.getItem('digitalclass-name') || demoProfileNames[role]).split(' ')[0]
  const heading = role === 'student' || role === 'teacher' ? `Good morning, ${firstName}` : data.heading
  const assignmentsLink = `/app/${role}/assignments`
  const aiTool = role === 'student' ? 'assistant' : role === 'teacher' ? 'tools' : role === 'parent' ? 'summary' : role === 'hod' ? 'performance' : 'management'
  return (
    <div className="page-stack dashboard-page">
      <header className="dashboard-hero">
        <div className="dashboard-hero-copy">
          <div className="breadcrumb"><span>{person} workspace</span><span>/</span><span>{data.period}</span></div>
          <span className="page-eyebrow">{data.eyebrow}</span>
          <h1>{heading}</h1>
          <p>{data.description}</p>
          <div className="hero-cta-row">
            <Link to={assignmentsLink} className="primary-button">View what’s next <ArrowRight size={16} /></Link>
            <Link to={`/app/${role}/ai/${aiTool}`} className="plain-button"><Sparkles size={16} /> Learning tools</Link>
          </div>
        </div>
        <img className="dashboard-hero-image" src={data.image} alt="Students learning together in a classroom" />
        <div className="hero-image-shade" />
        <div className="hero-image-caption"><span className="caption-indicator" /> DIGITALCLASS · {role === 'admin' ? 'SCHOOL OPERATIONS' : 'LEARNING IN MOTION'}</div>
      </header>

      <section className="metric-grid" aria-label="Key figures">
        {data.metrics.map(({ label, value, change, icon: Icon, tone }) => (
          <article className="metric-card" key={label}>
            <div className={`metric-icon metric-icon-${tone}`}><Icon size={18} strokeWidth={1.8} /></div>
            <div className="metric-label">{label}</div>
            <strong className="metric-value">{value}</strong>
            <small>{change}</small>
          </article>
        ))}
      </section>

      <div className="dashboard-panels">
        <section className="surface-card progress-overview">
          <div className="card-heading">
            <div><span className="section-kicker">ACADEMIC SNAPSHOT</span><h2>{data.chartTitle}</h2><p>{data.chartLabel}</p></div>
            <Link to={`/app/${role}/results`} className="card-action">View report <ArrowUpRight size={14} /></Link>
          </div>
          <div className="chart-summary"><strong>{role === 'admin' ? '2,480' : role === 'hod' ? '84.2%' : '84.6%'}</strong><span className="chart-positive"><ArrowUpRight size={13} /> 8.4% this term</span><span className="chart-period">Last 12 weeks</span></div>
          <ProgressChart values={data.chartValues} />
          <div className="chart-axis"><span>Week 1</span><span>Week 4</span><span>Week 8</span><span>Week 12</span></div>
        </section>

        <section className="surface-card schedule-overview">
          <div className="card-heading"><div><span className="section-kicker">ON YOUR CALENDAR</span><h2>{data.scheduleTitle}</h2></div><Link to={`/app/${role}/${role === 'parent' ? 'examinations' : 'routine'}`} className="icon-link" aria-label="View complete schedule"><ArrowUpRight size={16} /></Link></div>
          <div className="schedule-items">
            {data.schedule.map((event, index) => (
              <article className="schedule-item" key={`${event.time}-${event.title}`}>
                <time>{event.time}</time><span className={`timeline-dot ${index === 0 ? 'timeline-dot-current' : ''}`} />
                <div className="schedule-event-copy"><strong>{event.title}</strong><span>{event.detail}</span></div>
                <span className={`event-state ${index === 0 ? 'event-state-active' : ''}`}>{event.state}</span>
              </article>
            ))}
          </div>
          <Link className="list-footer-link" to={`/app/${role}/${role === 'parent' ? 'examinations' : 'routine'}`}>Open calendar <ArrowRight size={14} /></Link>
        </section>

        <section className="surface-card attention-overview">
          <div className="card-heading"><div><span className="section-kicker">A FEW THINGS TO PICK UP</span><h2>{data.actionTitle}</h2></div><Link to={assignmentsLink} className="card-action">See all <ArrowRight size={14} /></Link></div>
          <div className="attention-items">
            {data.actionItems.map(({ title, detail, time, icon: Icon }, index) => (
              <Link className="attention-item" to={role === 'parent' ? `/app/${role}/notifications` : assignmentsLink} key={title}>
                <span className={`attention-icon attention-icon-${index}`}><Icon size={16} /></span>
                <span className="attention-copy"><strong>{title}</strong><small>{detail}</small></span><span className="attention-date">{time}</span><ArrowRight className="attention-arrow" size={14} />
              </Link>
            ))}
          </div>
        </section>

        <aside className="study-feature-card">
          <img src={imageAssets.group} alt="A small student group studying together" />
          <div className="study-feature-tint" />
          <span className="study-feature-label"><Sparkles size={14} /> PERSONALIZED STUDY SUPPORT</span>
          <div><h2>Make your next<br />study session count.</h2><p>{data.notice}</p></div>
          <Link to={`/app/${role}/ai/${role === 'student' ? 'planner' : aiTool}`}>Explore study support <ArrowRight size={15} /></Link>
        </aside>
      </div>
      <p className="demo-data-note">Sample workspace · All records shown are demonstration data.</p>
    </div>
  )
}

function CreateRecordDialog({ section, onClose, onCreate }: { section: string; onClose: () => void; onCreate: (row: DataRow) => void }) {
  const [name, setName] = useState('')
  const [detail, setDetail] = useState('')
  const label = section.replaceAll('-', ' ').replace(/s$/, '')
  return (
    <div className="dialog-scrim" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
      <section className="dialog-card" role="dialog" aria-modal="true" aria-labelledby="create-dialog-title">
        <button className="dialog-close" aria-label="Close dialog" onClick={onClose}>×</button>
        <span className="section-kicker">DEMO WORKSPACE</span><h2 id="create-dialog-title">Add {label}</h2>
        <p>This creates a local sample record. No information is sent to a server.</p>
        <form onSubmit={event => {
          event.preventDefault()
          onCreate({ name: name.trim(), detail: detail.trim() || `New ${label} added to this demo workspace`, date: 'Just now', status: 'New' })
        }}>
          <label>Title<input required autoFocus value={name} onChange={event => setName(event.target.value)} placeholder={`Enter a ${label} title`} /></label>
          <label>Details<textarea value={detail} onChange={event => setDetail(event.target.value)} placeholder="Add a short description" rows={3} /></label>
          <div className="dialog-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button"><Plus size={15} /> Add to workspace</button></div>
        </form>
      </section>
    </div>
  )
}

function RecordsPage({ role, section }: { role: ReturnType<typeof roleFromString>; section: string }) {
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  const nav = roleNavigation[role]
  const navItem = nav.find(item => item.path === section)
  const title = section === 'search' ? 'Search results' : navItem?.label ?? section.replaceAll('-', ' ').replace(/\b\w/g, char => char.toUpperCase())
  const initialQuery = searchParams.get('q') ?? ''
  const actionLabel = ({
    classes: 'class', subjects: 'subject', assignments: 'assignment', tests: 'test',
    quizzes: 'quiz', results: 'result', examinations: 'examination', notifications: 'notification',
    departments: 'department', semesters: 'semester', parents: 'parent', teachers: 'teacher',
    students: 'student', users: 'user',
  } as Record<string, string>)[section] ?? title
  const [search, setSearch] = useState(initialQuery)
  const [filter, setFilter] = useState('All records')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [rows, setRows] = useState<DataRow[]>(() => section === 'search' ? Object.values(pageRows).flat() : pageRows[section] ?? [
    { name: `Semester VI ${title.toLowerCase()} overview`, detail: 'Computer Science · Academic year 2026–27', date: 'Updated Nov 22', status: 'Active' },
    { name: `Academic ${title.toLowerCase()} review`, detail: 'Department operations · Draft for review', date: 'Updated Nov 20', status: 'In progress' },
    { name: `Student ${title.toLowerCase()} summary`, detail: 'Semester VI · Computer Science', date: 'Updated Nov 18', status: 'Ready' },
  ])
  const rowsFiltered = useMemo(() => rows.filter(row => {
    const matchesText = `${row.name} ${row.detail} ${row.date} ${row.status}`.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = filter === 'All records' || row.status.toLowerCase().includes(filter.toLowerCase())
    return matchesText && matchesStatus
  }), [filter, initialQuery, rows, search, section])

  function addRecord(row: DataRow) {
    setRows(current => [row, ...current])
    setDialogOpen(false)
    setNotice(`${row.name} has been added to this demo workspace.`)
  }

  function updateStatus(index: number) {
    setRows(current => current.map((row, rowIndex) => rowIndex === index
      ? { ...row, status: row.status === 'Complete' ? 'In progress' : 'Complete' }
      : row))
  }

  function exportRows() {
    const csv = ['Name,Details,Date,Status', ...rowsFiltered.map(row =>
      [row.name, row.detail, row.date, row.status].map(value => `"${value.replaceAll('"', '""')}"`).join(','))]
      .join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    link.download = `${section}-demo.csv`
    link.click()
    URL.revokeObjectURL(link.href)
    setNotice('A CSV export of the visible sample records was downloaded.')
  }

  return (
    <div className="page-stack records-page">
      <div className="breadcrumb"><Link to={`/app/${role}`}>Overview</Link><span>/</span><span>{title}</span></div>
      <header className="page-title-row"><div><span className="page-eyebrow">{roleOptions.find(option => option.id === role)?.label} WORKSPACE</span><h1>{title}</h1><p>Review and manage {title.toLowerCase()} in your school workspace.</p></div>{section !== 'search' && <button className="primary-button" onClick={() => setDialogOpen(true)}><Plus size={16} /> Add {actionLabel.toLowerCase()}</button>}</header>
      {section === 'search' && initialQuery && <p className="search-result-note"><Search size={15} /> Showing matches for <strong>“{initialQuery}”</strong> <button onClick={() => navigate(`/app/${role}/search`)}>Clear filter</button></p>}
      {notice && <div className="inline-notice" role="status"><Check size={15} />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss message">×</button></div>}
      <section className="surface-card records-card">
        <header className="records-toolbar"><div><strong>{rowsFiltered.length} records</strong><span> · Updated just now</span></div><div className="records-tools">
          <label className="table-search"><Search size={15} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Filter this list" /></label>
          <label className="filter-select"><select value={filter} onChange={event => setFilter(event.target.value)}><option>All records</option><option>Active</option><option>Pending</option><option>In progress</option></select><ChevronDown size={14} /></label>
          <button className="secondary-button export-button" onClick={exportRows}><FileDown size={15} /> Export</button>
        </div></header>
        <div className="record-list">
          {rowsFiltered.map((row, index) => (
            <article className="record-row" key={`${row.name}-${index}`}>
              <span className={`record-leading-icon record-icon-${index % 3}`}>{section === 'assignments' ? <ClipboardList size={17} /> : section === 'classes' || section === 'subjects' ? <BookOpen size={17} /> : <CalendarDays size={17} />}</span>
              <span className="record-primary"><strong>{row.name}</strong><small>{row.detail}</small></span>
              <span className="record-date"><Clock3 size={13} />{row.date}</span>
              <span className={`status-badge status-${row.status.toLowerCase().replaceAll(' ', '-')}`}>{row.status}</span>
              <button className="record-action" onClick={() => updateStatus(rows.indexOf(row))} aria-label={`Update status for ${row.name}`}>{row.status === 'Complete' ? <Check size={15} /> : <ArrowRight size={15} />}</button>
            </article>
          ))}
          {rowsFiltered.length === 0 && <div className="table-empty"><Search size={22} /><strong>No matching records</strong><span>Try adjusting your search or status filter.</span></div>}
        </div>
        <footer className="records-footer"><span>Showing {rowsFiltered.length} of {rows.length} records</span><span>Demo data · Changes remain in this session</span></footer>
      </section>
      <p className="demo-data-note">This frontend uses sample data only. Changes are not sent to a server.</p>
      {dialogOpen && <CreateRecordDialog section={section} onClose={() => setDialogOpen(false)} onCreate={addRecord} />}
      <span className="visually-hidden" aria-live="polite">{location.pathname}</span>
    </div>
  )
}

export default function WorkspacePage() {
  const { role: roleParam, section: sectionParam } = useParams()
  const location = useLocation()
  const role = roleFromString(roleParam)
  return sectionParam
    ? <RecordsPage key={`${location.pathname}${location.search}`} role={role} section={sectionParam} />
    : <DashboardHome role={role} />
}
