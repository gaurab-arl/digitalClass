import { useDeferredValue, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FileUp, Plus, Search } from 'lucide-react'
import { Button, ButtonLink, Card, Empty, Load, PageHeader, Tabs, inputClass, useToast } from '@/components/ui'
import { agoInline, plural } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { Note } from '@/types'

type View = 'all' | 'mine' | 'class'

export default function NotesPage() {
  const [search, setSearch] = useState('')
  const [view, setView] = useState<View>('all')
  const query = useAll<Note>('/study/notes/', { search: useDeferredValue(search) })
  const { send, pending } = useSend()
  const navigate = useNavigate()
  const toast = useToast()
  const input = useRef<HTMLInputElement>(null)
  const shown = query.items.filter(note => view === 'all' || note.source === view)

  async function create(title = 'Untitled note', body = '') {
    const note = await send<Note>('POST', '/study/notes/', { title, body, classId: null, topicId: null })
    if (note) navigate(`/app/notes/${note.id}${body ? '' : '?edit=1'}`)
  }

  /** Plain text is read here. Other formats go to the server, which extracts the words. */
  async function upload(file: File | undefined) {
    if (input.current) input.current.value = ''
    if (!file) return
    if (file.size > 25 * 1024 * 1024) return toast(`${file.name} is over 25 MB. Choose a smaller file.`, 'bad')
    if (/\.(txt|md)$/i.test(file.name)) return create(file.name.replace(/\.\w+$/, ''), await file.text())
    const form = new FormData()
    form.append('file', file)
    const note = await send<Note>('POST', '/study/notes/from-file/', form)
    if (note) navigate(`/app/notes/${note.id}`)
  }

  return (
    <>
      <PageHeader title="Notes" description="Chat with a note, take a quiz on it, turn it into flashcards or get a summary.">
        <input ref={input} type="file" hidden accept=".txt,.md,.pdf,.docx" onChange={event => void upload(event.target.files?.[0])} />
        <Button variant="secondary" disabled={pending} onClick={() => input.current?.click()}><FileUp size={18} /> Upload</Button>
        <Button disabled={pending} onClick={() => void create()}><Plus size={18} /> New note</Button>
      </PageHeader>
      <Tabs label="Filter notes" value={view} onChange={setView} items={[{ value: 'all', label: 'All notes' }, { value: 'mine', label: 'Written by me' }, { value: 'class', label: 'From my teachers' }]} />
      <label className="relative mb-4 block max-w-md">
        <span className="sr-only">Search notes</span><Search size={16} className="absolute top-2.5 left-3 text-muted" />
        <input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search inside your notes" className={`${inputClass} pl-9`} />
      </label>
      <Load query={query}>
        {() => shown.length === 0 ? <Empty title={search ? 'No notes match' : 'No notes yet'}>{search ? 'Try another word from the note.' : 'Write one after class, or upload what you already have.'}</Empty> : (
          <Card flush>
            <ul className="divide-y divide-line">
              {shown.map(note => (
                <li key={note.id} className="flex flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
                  <div className="min-w-0 flex-1 basis-80">
                    <Link to={`/app/notes/${note.id}`} className="font-medium text-ink hover:underline">{note.title}</Link>
                    <p className="line-clamp-1">{note.body || 'Empty note'}</p>
                    <p className="text-sm text-muted">{note.className || 'No class'}. {note.source === 'class' ? `Shared by ${note.authorName}` : `Updated ${agoInline(note.updatedAt)}`}{note.bestScore !== null && `. Best quiz ${note.bestScore}%`}{note.cardCount > 0 && `. ${plural(note.cardCount, 'card')}`}</p>
                  </div>
                  <span className="flex gap-4">{(['Chat', 'Quiz', 'Cards', 'Summary'] as const).map(tool => <ButtonLink key={tool} variant="quiet" to={`/app/notes/${note.id}?tool=${tool.toLowerCase()}`}>{tool}</ButtonLink>)}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </Load>
    </>
  )
}
