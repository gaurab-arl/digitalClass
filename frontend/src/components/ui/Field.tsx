import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/format'

/** For selects and inputs that sit in a toolbar and size to their content. */
export const compactInputClass =
  'min-h-9 rounded-lg border border-line bg-surface px-3 text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25'

export const inputClass = `w-full ${compactInputClass}`

type Wrap = { label: string; hint?: string; error?: string; className?: string }

function Wrapper({ label, hint, error, className, children }: Wrap & { children: ReactNode }) {
  return (
    <label className={cn('grid content-start gap-1.5 text-sm font-medium text-ink', className)}>
      {label}
      {children}
      {hint && !error && <span className="font-normal text-muted">{hint}</span>}
      {error && <span role="alert" className="font-medium text-bad">{error}</span>}
    </label>
  )
}

const strong = 'font-normal'

export function TextField({ label, hint, error, className, ...rest }: Wrap & InputHTMLAttributes<HTMLInputElement>) {
  return <Wrapper {...{ label, hint, error, className }}><input className={cn(inputClass, strong)} aria-invalid={Boolean(error)} {...rest} /></Wrapper>
}

export function TextArea({ label, hint, error, className, ...rest }: Wrap & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <Wrapper {...{ label, hint, error, className }}><textarea className={cn(inputClass, strong, 'min-h-28 py-2.5')} aria-invalid={Boolean(error)} {...rest} /></Wrapper>
}

export type Option = { value: string; label: string }

export function SelectField({ label, hint, error, className, options, ...rest }: Wrap & { options: Option[] } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Wrapper {...{ label, hint, error, className }}>
      <select className={cn(inputClass, strong)} aria-invalid={Boolean(error)} {...rest}>
        {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </Wrapper>
  )
}

export function Switch({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-6 py-3">
      <span>
        <span className="block font-medium text-ink">{label}</span>
        {hint && <span className="text-sm text-muted">{hint}</span>}
      </span>
      <input type="checkbox" role="switch" className="peer sr-only" checked={checked} onChange={event => onChange(event.target.checked)} />
      <span aria-hidden className="relative h-6.5 w-11 shrink-0 rounded-full bg-line transition peer-checked:bg-accent-solid peer-focus-visible:ring-3 peer-focus-visible:ring-accent/40 after:absolute after:top-0.75 after:left-0.75 after:size-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-4.5" />
    </label>
  )
}
