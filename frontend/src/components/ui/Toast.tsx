import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { cn } from '@/lib/format'

type Tone = 'good' | 'bad'
const ToastContext = createContext<(message: string, tone?: Tone) => void>(() => {})
export const useToast = () => useContext(ToastContext)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<{ id: number; message: string; tone: Tone }[]>([])
  const show = useCallback((message: string, tone: Tone = 'good') => {
    const id = Date.now() + Math.random()
    setToasts(list => [...list.slice(-2), { id, message, tone }])
    setTimeout(() => setToasts(list => list.filter(toast => toast.id !== id)), tone === 'bad' ? 6000 : 3200)
  }, [])

  return (
    <ToastContext value={show}>
      {children}
      <div aria-live="polite" className="no-print pointer-events-none fixed inset-x-4 bottom-5 z-50 grid justify-items-center gap-2">
        {toasts.map(toast => (
          <p key={toast.id} className={cn('pointer-events-auto rounded-lg px-4 py-2.5 font-medium shadow-lift', toast.tone === 'bad' ? 'bg-bad-soft text-bad' : 'bg-ink text-surface')}>{toast.message}</p>
        ))}
      </div>
    </ToastContext>
  )
}
