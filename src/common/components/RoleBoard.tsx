import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search, Sparkles } from 'lucide-react'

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
    <section className="page-stack">
      <header className="dc-hero-banner">
        <div className="dc-hero-banner-copy">
          <span className="dc-hero-banner-eyebrow">
            <Sparkles size={13} /> {spec.eyebrow}
          </span>
          <h1>{spec.title}</h1>
          <p>{spec.subtitle}</p>
        </div>
      </header>

      {spec.stats && (
        <section className="metric-grid" aria-label="Section summary">
          {spec.stats.map(stat => (
            <article className="metric-card" key={stat.label}>
              <div className="metric-label">{stat.label}</div>
              <strong className="metric-value">{stat.value}</strong>
              <small>{stat.hint}</small>
            </article>
          ))}
        </section>
      )}

      {spec.ai && (
        <section className="surface-card grid grid-cols-[1.1fr_.9fr] gap-5 max-[900px]:grid-cols-1">
          <form
            className="grid gap-3"
            onSubmit={event => {
              event.preventDefault()
              if (!prompt.trim()) return
              setNotes(current => [prompt.trim(), ...current])
            }}
          >
            <label className="grid gap-2 text-xs font-bold text-[var(--ink-muted)]">
              Ask the workspace
              <textarea
                className="min-h-[110px] w-full rounded-xl border border-[var(--line)] bg-[var(--canvas)] p-3 text-sm text-[var(--ink-primary)] outline-none focus:border-[var(--accent-periwinkle)]"
                value={prompt}
                onChange={event => setPrompt(event.target.value)}
                placeholder={spec.ai.placeholder}
              />
            </label>
            <div>
              <button className="primary-button" type="submit">
                <Sparkles size={15} /> Save study note
              </button>
            </div>
            <p className="m-0 rounded-xl bg-[var(--soft)] p-3.5 text-sm leading-relaxed text-[var(--ink-muted)]">
              {spec.ai.reply}
            </p>
          </form>
          <div>
            <h2 className="mt-0 mb-3 text-base font-bold text-[var(--ink-primary)]">Saved in this session</h2>
            <ul className="m-0 grid list-none gap-2 p-0">
              {notes.map((note, index) => (
                <li
                  key={`${index}-${note.slice(0, 12)}`}
                  className="rounded-xl border border-[var(--line)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)]"
                >
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="dc-stream-grid">
        <section className="surface-card">
          <div className="relative mb-4">
            <Search size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--muted)]" />
            <input
              className="h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--canvas)] pr-3.5 pl-10 text-sm text-[var(--ink-primary)] outline-none transition focus:border-[var(--accent-periwinkle)] focus:bg-[var(--surface)]"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Filter this section…"
              aria-label="Filter this section"
            />
          </div>

          {spec.composer && (
            <form
              className="mb-5 grid grid-cols-[1.3fr_1fr_auto] items-end gap-3 max-[760px]:grid-cols-1"
              onSubmit={event => {
                event.preventDefault()
                if (!draft.trim()) return
                setRows(current => [
                  { title: draft.trim(), detail: detail.trim() || 'Added in this demo session', meta: 'Just now', status: 'New' },
                  ...current,
                ])
                setDraft('')
                setDetail('')
              }}
            >
              <label className="grid gap-1.5 text-xs font-bold text-[var(--ink-muted)]">
                {spec.composer.primary}
                <input
                  className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--canvas)] px-3 text-sm text-[var(--ink-primary)] outline-none focus:border-[var(--accent-periwinkle)]"
                  value={draft}
                  onChange={event => setDraft(event.target.value)}
                  required
                />
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-[var(--ink-muted)]">
                {spec.composer.secondary}
                <input
                  className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--canvas)] px-3 text-sm text-[var(--ink-primary)] outline-none focus:border-[var(--accent-periwinkle)]"
                  value={detail}
                  onChange={event => setDetail(event.target.value)}
                />
              </label>
              <button className="primary-button" type="submit">Add</button>
            </form>
          )}

          {visible.length === 0 ? (
            <div className="py-10 text-center text-sm text-[var(--ink-muted)]">
              <strong className="mb-1 block text-base text-[var(--ink-primary)]">No items match "{query}"</strong>
              Try another keyword or clear the filter.
            </div>
          ) : (
            <div className="overflow-x-auto">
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
                        <strong className="block text-[var(--ink-primary)]">{row.title}</strong>
                        <span className="text-xs text-[var(--ink-muted)]">{row.detail}</span>
                      </td>
                      <td className="whitespace-nowrap">{row.meta}</td>
                      <td><span className={pillClass(row.status)}>{row.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="demo-data-note mt-4">Sample workspace · Changes stay in this browser session.</p>
        </section>

        <aside className="flex flex-col justify-between gap-4 rounded-[20px] bg-gradient-to-br from-[#161933] via-[#343E70] to-[#6E7BF2] p-6 text-white shadow-[0_18px_40px_rgba(22,25,51,0.18)]">
          <div>
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[10px] font-extrabold tracking-[0.08em] text-[#EEF0FF] uppercase">
              In this workspace
            </span>
            <h2 className="mt-3 mb-2 [font-family:'Manrope',sans-serif] text-xl leading-[1.25] font-extrabold text-white">
              {spec.asideTitle}
            </h2>
            <p className="m-0 text-sm leading-relaxed text-[#EEF0FF]/85">
              {spec.asideBody}
            </p>
          </div>
          {spec.asideAction && (
            <div>
              <Link className="light-button" to={spec.asideAction.to}>
                {spec.asideAction.label} <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}

export function MissingSection({ role }: { role: string }) {
  return (
    <section className="surface-card py-12 text-center">
      <strong className="mb-2 block text-lg text-[var(--ink-primary)]">We could not find that section</strong>
      <p className="mx-auto mb-5 max-w-md text-sm text-[var(--ink-muted)]">
        Head back to your workspace overview and pick a link from the menu.
      </p>
      <Link className="primary-button" to={`/app/${role}`}>Return to overview</Link>
    </section>
  )
}
