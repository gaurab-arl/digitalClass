import type { ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/format'
import { IconButton } from './Button'

export type Column<T> = {
  header: string
  cell: (row: T) => ReactNode
  align?: 'right'
  /** Hide on phones when the information is secondary. */
  wide?: boolean
}

export function Table<T>({ columns, rows, rowKey, caption, onRowClick }: { columns: Column<T>[]; rows: T[]; rowKey: (row: T) => string; caption: string; onRowClick?: (row: T) => void }) {
  return (
    <div className="thin-scroll overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line bg-sunk/60">
            {columns.map(column => (
              <th key={column.header} scope="col" className={cn('px-4 py-2 text-[13px] font-medium whitespace-nowrap text-muted', column.align === 'right' && 'text-right', column.wide && 'max-md:hidden')}>{column.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={rowKey(row)} onClick={onRowClick && (() => onRowClick(row))} className={cn('border-b border-line last:border-0', onRowClick && 'cursor-pointer hover:bg-sunk')}>
              {columns.map(column => (
                <td key={column.header} className={cn('px-4 py-2.5 align-middle', column.align === 'right' && 'text-right tabular-nums', column.wide && 'max-md:hidden')}>{column.cell(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Pager({ page, pageSize, count, onChange }: { page: number; pageSize: number; count: number; onChange: (page: number) => void }) {
  const pages = Math.max(1, Math.ceil(count / pageSize))
  if (pages === 1) return null
  return (
    <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-1.5 text-sm">
      <span>{(page - 1) * pageSize + 1} to {Math.min(page * pageSize, count)} of {count}</span>
      <span className="flex items-center gap-1">
        <IconButton label="Previous page" disabled={page === 1} onClick={() => onChange(page - 1)}><ChevronLeft size={18} /></IconButton>
        Page {page} of {pages}
        <IconButton label="Next page" disabled={page === pages} onClick={() => onChange(page + 1)}><ChevronRight size={18} /></IconButton>
      </span>
    </div>
  )
}
