import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ChevronLeft, FileText, GalleryVerticalEnd, ListChecks, MessagesSquare, Pencil, Trash2 } from 'lucide-react'
import { Badge, Button, Confirm, Load } from '@/components/ui'
import { agoInline, cn } from '@/lib/format'
import { useGet, useSend } from '@/lib/query'
import type { Note } from '@/types'
import CardsTool from './CardsTool'
import ChatTool from './ChatTool'
import NoteEditor from './NoteEditor'
import QuizTool from './QuizTool'
import SummaryTool from './SummaryTool'

const tools = [
  { id: 'chat', label: 'Chat', icon: MessagesSquare }, { id: 'quiz', label: 'Quiz', icon: ListChecks },
  { id: 'cards', label: 'Cards', icon: GalleryVerticalEnd }, { id: 'summary', label: 'Summary', icon: FileText },
] as const

export default function NotePage() {
  const { noteId } = useParams()
  const query = useGet<Note>(`/study/notes/${noteId}/`)
  return <Load query={query}>{note => <Workspace key={note.id} note={note} />}</Load>
}

function Workspace({ note }: { note: Note }) {
  const [params, setParams] = useSearchParams()
  const tool = tools.find(item => item.id === params.get('tool'))?.id ?? 'chat'
  const editing = params.get('edit') === '1' && note.source === 'mine'
  // Arriving with a tool already chosen, on a phone, that tool comes before the note.
  const [toolFirst] = useState(params.has('tool'))
  const [marked, setMarked] = useState('')
  const [deleting, setDeleting] = useState(false)
  const { send, pending } = useSend()
  const navigate = useNavigate()

  return (
    <>
      <Link to="/app/notes" className="mb-3 inline-flex items-center gap-1 font-semibold text-accent hover:underline"><ChevronLeft size={18} /> Notes</Link>
      <div className="grid items-start gap-5 lg:grid-cols-[1.15fr_1fr]">
        <article className="min-w-0 rounded-2xl border border-line bg-surface p-5 sm:p-7">
          {editing ? <NoteEditor note={note} onDone={() => setParams({ tool })} /> : (
            <>
              <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h1 className="text-2xl">{note.title}</h1>
                  <p className="mt-1 text-sm text-muted">{note.className || 'No class'}, updated {agoInline(note.updatedAt)}</p>
                </div>
                {note.source === 'mine'
                  ? <span className="flex gap-2"><Button variant="secondary" size="sm" onClick={() => setParams({ tool, edit: '1' })}><Pencil size={15} /> Edit</Button><Button variant="danger" size="sm" onClick={() => setDeleting(true)}><Trash2 size={15} /> Delete</Button></span>
                  : <Badge tone="accent">Shared by {note.authorName}</Badge>}
              </header>
              <NoteText body={note.body} marked={marked} />
            </>
          )}
        </article>

        <section aria-label="Study this note" className={cn('overflow-hidden rounded-3xl border border-line bg-surface lg:sticky lg:top-18', toolFirst && 'max-lg:order-first')}>
          <div role="tablist" aria-label="Study tools" className="grid grid-cols-4 border-b border-line">
            {tools.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" role="tab" aria-selected={tool === id} onClick={() => setParams({ tool: id })} className={cn('flex items-center justify-center gap-1.5 border-b-2 py-2.5 text-sm font-medium', tool === id ? 'border-accent text-accent' : 'border-transparent text-muted hover:text-ink')}><Icon size={16} className="max-sm:hidden" />{label}</button>
            ))}
          </div>
          <div className="p-4">
            {tool === 'chat' && <ChatTool note={note} onQuote={setMarked} />}
            {tool === 'quiz' && <QuizTool note={note} />}
            {tool === 'cards' && <CardsTool note={note} />}
            {tool === 'summary' && <SummaryTool note={note} onQuote={setMarked} />}
          </div>
        </section>
      </div>
      {deleting && <Confirm title="Delete this note?" message="The note and its chat are deleted. Flashcards you made from it stay in your deck." action="Delete note" pending={pending} onClose={() => setDeleting(false)} onConfirm={async () => { if ((await send('DELETE', `/study/notes/${note.id}/`, undefined, 'Note deleted')) !== undefined) navigate('/app/notes') }} />}
    </>
  )
}

/** The note itself. A sentence quoted by the assistant is highlighted in place. */
function NoteText({ body, marked }: { body: string; marked: string }) {
  const mark = useRef<HTMLElement>(null)
  useEffect(() => { void mark.current?.scrollIntoView({ block: 'center', behavior: 'smooth' }) }, [marked])
  if (!body) return <p>This note is empty. Choose Edit to start writing.</p>
  return (
    <div className="max-w-[68ch] text-base leading-7 text-ink">
      {body.split(/\n+/).map((paragraph, index) => {
        const start = marked ? paragraph.indexOf(marked) : -1
        return <p key={index} className="mb-4">{start < 0 ? paragraph : <>{paragraph.slice(0, start)}<mark ref={mark} className="rounded bg-[#fde9b3] text-[#15181f]">{marked}</mark>{paragraph.slice(start + marked.length)}</>}</p>
      })}
    </div>
  )
}
