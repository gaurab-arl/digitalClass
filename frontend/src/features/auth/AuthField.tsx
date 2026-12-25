import { useState, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/format'

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string }

/** A roomier field for the sign-in pages. Password fields can be shown. */
export default function AuthField({ label, hint, error, type, ...rest }: Props) {
  const [visible, setVisible] = useState(false)
  const secret = type === 'password'
  return (
    <div>
      <label className="grid gap-1.5 text-sm font-medium text-ink">
        {label}
        <span className={cn('flex h-11 items-center rounded-lg border bg-surface focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25', error ? 'border-bad' : 'border-line')}>
          <input type={secret && visible ? 'text' : type} aria-invalid={Boolean(error)} className="h-full min-w-0 flex-1 bg-transparent px-3 text-base font-normal text-ink placeholder:text-muted focus:outline-none" {...rest} />
          {secret && <button type="button" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)} className="mr-1 rounded-md px-2 py-1 text-sm font-medium text-accent hover:underline">{visible ? 'Hide' : 'Show'}</button>}
        </span>
      </label>
      {(error || hint) && <p role={error ? 'alert' : undefined} className={cn('mt-1.5 text-sm', error ? 'font-medium text-bad' : 'text-muted')}>{error ?? hint}</p>}
    </div>
  )
}
