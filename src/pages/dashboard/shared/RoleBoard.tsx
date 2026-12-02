import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

export type BoardRow = {
  title: string
  detail: string
  meta: string
  status: string
}

export type BoardSpec = {
  eyebrow: string
  title: string
  subtitle: string
  stats?: { label: string; value: string; hint: string }[]
  rows: BoardRow[]
  asideTitle: string
  asideBody: string
  asideAction?: { label: string; to: string }
  composer?: { primary: string; secondary: string }
  ai?: { placeholder: string; starter: string; reply: string }
}

function pillClass(status: string) {
  const value = status.toLowerCase()
  if (value.includes('due') || value.includes('open') || value.includes('review') || value.includes('risk')) return 'role-pill role-pill-amber'
  if (value.includes('done') || value.includes('active') || value.includes('published') || value.includes('sent') || value.includes('clear')) return 'role-pill role-pill-green'
  if (value.includes('miss') || value.includes('block') || value.includes('overdue')) return 'role-pill role-pill-rose'
  return 'role-pill'
}

export function RoleBoard({ spec }: { spec: BoardSpec }) {
  const [query, setQuery] = useState('')
  const [rows, setRows] = useState(spec.rows)
  const [draft, setDraft] = useState('')
  const [detail, setDetail] = useState('')
  const [prompt, setPrompt] = useState(spec.ai?.starter ?? '')
  const [notes, setNotes] = useState<string[]>(spec.ai ? [spec.ai.starter] : [])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return rows.filter(row => !q || `${row.title} ${row.detail} ${row.status}`.toLowerCase().includes(q))
  }, [query, rows])

  return (
    <div className="role-workspace">
      <header className="role-hero">
        <div>
          <span className="role-kicker">{spec.eyebrow}</span>
          <h1>{spec.title}</h1>
          <p>{spec.subtitle}</p>
        </div>
      </header>

      {spec.stats && (
        <section className="role-stats" aria-label="Section summary">
          {spec.stats.map(stat => (
            <article className="role-stat" key={stat.label}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
              <small>{stat.hint}</small>
            </article>
          ))}
        </section>
      )}

      {spec.ai && (
        <section className="ai-studio">
          <form
            onSubmit={event => {
              event.preventDefault()
              if (!prompt.trim()) return
              setNotes(current => [prompt.trim(), ...current])
            }}
          >
            <label>
              Ask the workspace
              <textarea value={prompt} onChange={event => setPrompt(event.target.value)} placeholder={spec.ai.placeholder} />
            </label>
            <div className="student-section-actions">
              <button className="primary-button" type="submit"><Sparkles size={15} /> Save study note</button>
            </div>
            <p className="ai-reply">{spec.ai.reply}</p>
          </form>
          <div>
            <h2 style={{ marginTop: 0, fontSize: 18 }}>Saved in this session</h2>
            <ul className="ai-saved">
              {notes.map((note, index) => <li key={`${index}-${note.slice(0, 12)}`}>{note}</li>)}
            </ul>
          </div>
        </section>
      )}

      <div className="role-layout">
        <section className="role-board">
          <div className="role-search">
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Filter this section" aria-label="Filter this section" />
          </div>
          {spec.composer && (
            <form
              className="role-composer"
              onSubmit={event => {
                event.preventDefault()
                if (!draft.trim()) return
                setRows(current => [{ title: draft.trim(), detail: detail.trim() || 'Added in this demo session', meta: 'Just now', status: 'New' }, ...current])
                setDraft('')
                setDetail('')
              }}
            >
              <label>
                {spec.composer.primary}
                <input value={draft} onChange={event => setDraft(event.target.value)} required />
              </label>
              <label>
                {spec.composer.secondary}
                <input value={detail} onChange={event => setDetail(event.target.value)} />
              </label>
              <button className="primary-button" type="submit">Add</button>
            </form>
          )}
          <div className="student-table-wrap">
            <table className="role-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>When</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {visible.map(row => (
                  <tr key={`${row.title}-${row.meta}`}>
                    <td>
                      <strong>{row.title}</strong>
                      <div>{row.detail}</div>
                    </td>
                    <td>{row.meta}</td>
                    <td><span className={pillClass(row.status)}>{row.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {visible.length === 0 && <p className="role-empty"><strong>Nothing matches</strong> Try a different word.</p>}
          </div>
        </section>
        <aside className="role-side">
          <span className="role-kicker" style={{ color: 'rgba(255,255,255,.8)' }}>IN THIS WORKSPACE</span>
          <h2>{spec.asideTitle}</h2>
          <p>{spec.asideBody}</p>
          {spec.asideAction && <Link className="primary-button" to={spec.asideAction.to}>{spec.asideAction.label}</Link>}
        </aside>
      </div>
      <p className="demo-data-note">Sample workspace · Changes stay in this browser session.</p>
    </div>
  )
}

export function MissingSection({ role }: { role: string }) {
  return (
    <section className="role-workspace">
      <div className="role-empty">
        <strong>That page is not in this workspace</strong>
        <p>Choose another item from the sidebar.</p>
        <Link className="primary-button" to={`/app/${role}`}>Back to overview</Link>
      </div>
    </section>
  )
}
