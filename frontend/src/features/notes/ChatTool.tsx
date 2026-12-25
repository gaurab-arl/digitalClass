import { useState } from 'react'
import { useAll, useSend } from '@/lib/query'
import type { ChatMessage, Note } from '@/types'
import Conversation from './Conversation'

export default function ChatTool({ note, onQuote }: { note: Note; onQuote: (text: string) => void }) {
  const chat = useAll<ChatMessage>(`/study/notes/${note.id}/chat/`)
  const [asking, setAsking] = useState('')
  const { send, pending } = useSend()
  const messages = asking ? [...chat.items, { id: 'asking', from: 'student' as const, text: asking, quotes: [] }] : chat.items

  async function ask(question: string) {
    setAsking(question)
    const reply = await send<ChatMessage>('POST', `/study/notes/${note.id}/chat/`, { question })
    setAsking('')
    if (reply?.quotes[0]) onQuote(reply.quotes[0].text)
  }

  return (
    <>
      <Conversation messages={messages} pending={pending && Boolean(asking)} onAsk={question => void ask(question)} onQuote={quote => onQuote(quote.text)} quoteLabel={() => 'Show in note'}
        placeholder="Ask about this note"
        starters={['What are the main points?', 'Which costs and limits should I remember?', 'What could an exam ask from this?']}
        intro={<><h2 className="text-base">Talk it through</h2><p className="mt-1">Answers come from this note, with the sentences they used. Pick one to see it in place.</p></>} />
      {chat.items.length > 0 && <button type="button" onClick={() => void send('DELETE', `/study/notes/${note.id}/chat/`)} className="mt-3 text-sm font-semibold text-muted hover:text-ink">Clear this chat</button>}
    </>
  )
}
