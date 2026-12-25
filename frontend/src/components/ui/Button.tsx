import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/format'

type Variant = 'primary' | 'secondary' | 'quiet' | 'danger'
type Size = 'md' | 'sm'
type Look = { variant?: Variant; size?: Size }

const variants: Record<Variant, string> = {
  primary: 'bg-accent-solid text-white hover:brightness-90',
  secondary: 'border border-line bg-surface text-ink hover:border-muted',
  quiet: 'text-accent hover:underline underline-offset-4',
  danger: 'border border-line bg-surface text-bad hover:border-bad hover:bg-bad-soft',
}
const sizes: Record<Size, string> = { md: 'min-h-9 px-3.5', sm: 'min-h-7.5 px-2.5 text-sm' }

export const buttonClass = ({ variant = 'primary', size = 'md' }: Look = {}, extra = '') =>
  cn('inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg font-medium whitespace-nowrap disabled:opacity-50', variants[variant], variant === 'quiet' ? 'min-h-7.5 text-sm' : sizes[size], extra)

export function Button({ variant, size, className, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & Look) {
  return <button type={type} className={buttonClass({ variant, size }, className)} {...rest} />
}

export function ButtonLink({ variant, size, className, ...rest }: LinkProps & Look) {
  return <Link className={buttonClass({ variant, size }, className)} {...rest} />
}

/** Icon-only button. The label is read by screen readers and shown on hover. */
export function IconButton({ label, className, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; children: ReactNode }) {
  return (
    <button type="button" aria-label={label} title={label} className={cn('relative grid size-8.5 shrink-0 place-items-center rounded-lg text-muted hover:bg-sunk hover:text-ink disabled:opacity-40', className)} {...rest}>
      {children}
    </button>
  )
}
