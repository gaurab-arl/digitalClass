import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { PageHeader } from '@/components/ui'
import { useAll, useSend } from '@/lib/query'
import type { ChatMessage, Note } from '@/types'
import Conversation from './Conversation'

/** One question across every note the student has, including those shared by teachers. */
export default function AskPage() {
  const notes = useAll<Note>('/study/notes/')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const { send, pending } = useSend()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const started = useRef(false)

  async function ask(question: string) {
    setMessages(list => [...list, { id: crypto.randomUUID(), from: 'student', text: question, quotes: [] }])
    const reply = await send<ChatMessage>('POST', '/study/ask/', { question })
    if (reply) setMessages(list => [...list, reply])
  }

  // The home page sends its question here as ?q=
  const first = params.get('q')
  useEffect(() => {
    if (!first || started.current) return
    started.current = true
    setParams({}, { replace: true })
    void ask(first)
  })

  return (
    <div className="max-w-4xl">
      <PageHeader title="Ask my notes" description={notes.data ? `Searches all ${notes.items.length} of your notes, including the ones your teachers shared.` : undefined} />
      <section className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <Conversation tall messages={messages} pending={pending} onAsk={question => void ask(question)} onQuote={quote => navigate(`/app/notes/${quote.noteId}`)} quoteLabel={quote => quote.noteTitle}
          placeholder="Ask anything from your classes"
          starters={['When is a heuristic admissible?', 'How do I fix an unbalanced AVL tree?', 'What is starvation, and how is it prevented?', 'When does Newton-Raphson fail?']}
          intro={<><h2 className="text-base">What are you stuck on?</h2><p className="mt-1 max-w-[56ch]">You get an answer from your own notes and a link to each one it used. Check anything important with your teacher.</p></>} />
      </section>
    </div>
  )
}
