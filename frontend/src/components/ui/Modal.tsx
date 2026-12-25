import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/format'
import { Button, IconButton } from './Button'

/** Uses the native <dialog>, which traps focus and closes on Escape for us. */
export function Modal({ title, onClose, wide, children }: { title: string; onClose: () => void; wide?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={event => { event.preventDefault(); onClose() }}
      onMouseDown={event => { if (event.target === ref.current) onClose() }}
      className={cn('m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] overflow-hidden rounded-3xl border border-line bg-surface p-0 text-body shadow-lift backdrop:bg-black/40', wide ? 'max-w-3xl' : 'max-w-lg')}
    >
      <div className="thin-scroll max-h-[calc(100dvh-34px)] overflow-y-auto p-5">
        <header className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-lg">{title}</h2>
          <IconButton label="Close" onClick={onClose} className="-mr-2"><X size={20} /></IconButton>
        </header>
        {children}
      </div>
    </dialog>
  )
}

export function Confirm({ title, message, action, tone = 'danger', pending, onConfirm, onClose }: { title: string; message: string; action: string; tone?: 'danger' | 'primary'; pending?: boolean; onConfirm: () => void; onClose: () => void }) {
  return (
    <Modal title={title} onClose={onClose}>
      <p>{message}</p>
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button variant={tone} disabled={pending} onClick={onConfirm}>{action}</Button>
      </div>
    </Modal>
  )
}
