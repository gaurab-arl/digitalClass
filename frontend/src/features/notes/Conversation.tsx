import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Quote as QuoteIcon, Send } from 'lucide-react'
import { IconButton, inputClass } from '@/components/ui'
import { cn } from '@/lib/format'
import type { ChatMessage, Quote } from '@/types'

type Props = { messages: ChatMessage[]; pending: boolean; starters: string[]; intro: ReactNode; placeholder: string; tall?: boolean; onAsk: (question: string) => void; onQuote: (quote: Quote) => void; quoteLabel: (quote: Quote) => string }

/** Questions and answers. Every answer lists the sentences it came from. */
export default function Conversation({ messages, pending, starters, intro, placeholder, tall, onAsk, onQuote, quoteLabel }: Props) {
  const [text, setText] = useState('')
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => { if (messages.length || pending) void end.current?.scrollIntoView({ block: 'nearest' }) }, [messages.length, pending])
  const ask = (question: string) => { if (question.trim() && !pending) { onAsk(question.trim()); setText('') } }

  return (
    <div className="grid gap-4">
      <div aria-live="polite" className={cn('thin-scroll grid content-start gap-4 overflow-y-auto', tall ? 'h-[min(560px,56dvh)]' : 'h-[min(420px,50dvh)]')}>
        {messages.length === 0 && !pending && (
          <div className="grid gap-4">
            <div>{intro}</div>
            <div className="grid justify-items-start gap-2">{starters.map(item => <button key={item} type="button" onClick={() => ask(item)} className="rounded-lg border border-line px-3 py-1.5 text-left text-ink hover:border-muted">{item}</button>)}</div>
          </div>
        )}
        {messages.map(message => message.from === 'student'
          ? <p key={message.id} className="max-w-[85%] justify-self-end rounded-lg bg-sunk px-3 py-2 text-ink">{message.text}</p>
          : (
            <div key={message.id} className="max-w-[94%]">
              <p className="whitespace-pre-line text-ink">{message.text}</p>
              <ul className="mt-2 grid gap-2">
                {message.quotes.map((quote, index) => (
                  <li key={index}>
                    <button type="button" onClick={() => onQuote(quote)} className="group flex w-full gap-3 rounded-lg border border-line px-3 py-2.5 text-left hover:border-muted">
                      <QuoteIcon size={16} className="mt-1 shrink-0 text-accent" />
                      <span><span className="text-ink">{quote.text}</span><span className="mt-0.5 block text-[13px] font-medium text-accent group-hover:underline">{quoteLabel(quote)}</span></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        {pending && <p className="animate-pulse text-muted">Reading your notes</p>}
        <div ref={end} />
      </div>
      <form className="flex gap-2 border-t border-line pt-4" onSubmit={event => { event.preventDefault(); ask(text) }}>
        <input aria-label="Your question" value={text} onChange={event => setText(event.target.value)} placeholder={placeholder} className={inputClass} />
        <IconButton type="submit" label="Ask" disabled={pending || !text.trim()} className="size-9 bg-accent-solid text-white hover:bg-accent-solid hover:text-white"><Send size={18} /></IconButton>
      </form>
    </div>
  )
}
