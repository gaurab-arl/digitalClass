import { useRef, useState } from 'react'
import { FileText, Paperclip, X } from 'lucide-react'
import { ApiError, uploadFile } from '@/lib/api'
import { fileSize } from '@/lib/format'
import type { FileRef } from '@/types'
import { Button } from './Button'
import { useToast } from './Toast'

const MAX_BYTES = 25 * 1024 * 1024

export function FileList({ files, onRemove }: { files: FileRef[]; onRemove?: (file: FileRef) => void }) {
  if (files.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-2">
      {files.map(file => (
        <li key={file.id} className="flex max-w-full items-center gap-2.5 rounded-xl border border-line bg-sunk py-2 pr-3 pl-2.5">
          <FileText size={18} className="shrink-0 text-accent" />
          <span className="min-w-0">
            {file.url
              ? <a href={file.url} target="_blank" rel="noreferrer" className="block truncate text-sm font-semibold text-ink hover:underline">{file.name}</a>
              : <span className="block truncate text-sm font-semibold text-ink">{file.name}</span>}
            <span className="text-[13px] text-muted">{fileSize(file.size)}</span>
          </span>
          {onRemove && <button type="button" aria-label={`Remove ${file.name}`} onClick={() => onRemove(file)} className="rounded-full p-1 text-muted hover:text-bad"><X size={16} /></button>}
        </li>
      ))}
    </ul>
  )
}

export function FilePicker({ files, onChange }: { files: FileRef[]; onChange: (files: FileRef[]) => void }) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const toast = useToast()

  async function add(list: globalThis.FileList | null) {
    const picked = [...(list ?? [])]
    const tooBig = picked.find(file => file.size > MAX_BYTES)
    if (tooBig) return toast(`${tooBig.name} is over 25 MB. Choose a smaller file.`, 'bad')
    setBusy(true)
    try {
      onChange([...files, ...(await Promise.all(picked.map(uploadFile)))])
    } catch (error) {
      toast(error instanceof ApiError ? error.message : 'That file couldn’t be uploaded.', 'bad')
    } finally {
      setBusy(false)
      if (input.current) input.current.value = ''
    }
  }

  return (
    <div className="grid gap-3">
      <FileList files={files} onRemove={file => onChange(files.filter(item => item.id !== file.id))} />
      <input ref={input} type="file" multiple hidden onChange={event => void add(event.target.files)} />
      <Button variant="secondary" size="sm" className="justify-self-start" disabled={busy} onClick={() => input.current?.click()}>
        <Paperclip size={16} /> {busy ? 'Uploading' : 'Attach files'}
      </Button>
    </div>
  )
}
