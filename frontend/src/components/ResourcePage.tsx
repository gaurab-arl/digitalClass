import { useDeferredValue, useState, type ReactNode } from 'react'
import { Download, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { fetchAll } from '@/lib/api'
import { downloadCsv } from '@/lib/format'
import { usePage, useSend } from '@/lib/query'
import { Button, Confirm, Empty, IconButton, Load, Modal, PageHeader, Pager, SelectField, Table, TextArea, TextField, compactInputClass, inputClass, useToast, type Column, type Option } from './ui'

export type FormField = {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'number' | 'date' | 'time' | 'select' | 'textarea'
  options?: Option[]
  required?: boolean
  hint?: string
  initial?: string | number
  /** Take the full width of the form. */
  full?: boolean
}

type Values = Record<string, string | number | null>

/** A form described by data. Shows server-side field errors next to the right input. */
export function RecordForm({ fields, initial, submitLabel, pending, errors, onSubmit, onCancel }: {
  fields: FormField[]; initial?: Record<string, unknown>; submitLabel: string; pending: boolean
  errors?: Record<string, string>; onSubmit: (values: Values) => void; onCancel: () => void
}) {
  return (
    <form
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={event => {
        event.preventDefault()
        const form = new FormData(event.currentTarget)
        onSubmit(Object.fromEntries(fields.map(({ name, type }) => {
          const raw = String(form.get(name) ?? '').trim()
          if (type === 'number') return [name, raw === '' ? null : Number(raw)]
          return [name, type === 'date' && !raw ? null : raw]
        })))
      }}
    >
      {fields.map(({ name, label, type = 'text', options, required, hint, initial: fallback, full }) => {
        const common = { name, label, hint, required, error: errors?.[name], defaultValue: String(initial?.[name] ?? fallback ?? ''), className: full || type === 'textarea' ? 'sm:col-span-2' : undefined }
        if (type === 'select') return <SelectField key={name} {...common} options={options ?? []} />
        if (type === 'textarea') return <TextArea key={name} {...common} />
        return <TextField key={name} {...common} type={type} step={type === 'number' ? 'any' : undefined} min={type === 'number' ? 0 : undefined} />
      })}
      <div className="mt-2 flex justify-end gap-2 sm:col-span-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={pending}>{submitLabel}</Button>
      </div>
    </form>
  )
}

export type Filter = { name: string; label: string; options: Option[] }

type Props<T> = {
  title: string
  description?: string
  /** API collection, e.g. '/students/'. List, create, update and delete all use it. */
  path: string
  /** Singular, lower case: 'student'. Used in buttons and messages. */
  noun: string
  columns: Column<T>[]
  fields?: FormField[]
  filters?: Filter[]
  nameOf: (row: T) => string
  onOpen?: (row: T) => void
  rowActions?: (row: T) => ReactNode
  exportColumns?: (keyof T & string)[]
  canDelete?: boolean
  canCreate?: boolean
  searchable?: boolean
  children?: ReactNode
}

const PAGE_SIZE = 10

/** Search, filter, page, add, edit, delete and export for any collection in the API. */
export function ResourcePage<T extends { id: string }>({ title, description, path, noun, columns, fields, filters = [], nameOf, onOpen, rowActions, exportColumns, canDelete = true, canCreate = true, searchable = true, children }: Props<T>) {
  const [search, setSearch] = useState('')
  const [chosen, setChosen] = useState<Record<string, string>>({})
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState<T | 'new' | null>(null)
  const [deleting, setDeleting] = useState<T | null>(null)
  const { send, pending, error, reset } = useSend()
  const toast = useToast()

  const params = { search: useDeferredValue(search), ...chosen }
  const list = usePage<T>(path, { ...params, page, pageSize: PAGE_SIZE })
  const filtered = Boolean(search || Object.values(chosen).some(Boolean))

  const close = () => { setEditing(null); reset() }

  async function save(values: Values) {
    const isNew = editing === 'new'
    const saved = await send(isNew ? 'POST' : 'PATCH', isNew ? path : `${path}${(editing as T).id}/`, values, isNew ? `Added ${noun}` : 'Changes saved')
    if (saved !== undefined) close()
  }

  async function remove() {
    const done = await send('DELETE', `${path}${deleting!.id}/`, undefined, `Deleted ${nameOf(deleting!)}`)
    if (done !== undefined) { setDeleting(null); setPage(1) }
  }

  async function exportAll() {
    try {
      const rows = await fetchAll<T>(path, params)
      downloadCsv(`${title.toLowerCase().replaceAll(' ', '-')}.csv`, [exportColumns!, ...rows.map(row => exportColumns!.map(key => String(row[key] ?? '')))])
    } catch {
      toast('The export didn’t finish. Try again.', 'bad')
    }
  }

  const allColumns: Column<T>[] = fields || rowActions
    ? [...columns, {
        header: 'Actions', align: 'right',
        cell: row => (
          <span className="flex items-center justify-end gap-1" onClick={event => event.stopPropagation()}>
            {rowActions?.(row)}
            {fields && <IconButton label={`Edit ${nameOf(row)}`} onClick={() => setEditing(row)}><Pencil size={17} /></IconButton>}
            {fields && canDelete && <IconButton label={`Delete ${nameOf(row)}`} className="hover:bg-bad-soft hover:text-bad" onClick={() => setDeleting(row)}><Trash2 size={17} /></IconButton>}
          </span>
        ),
      }]
    : columns

  return (
    <>
      <PageHeader title={title} description={description}>
        {exportColumns && <Button variant="secondary" onClick={() => void exportAll()}><Download size={17} /> Export CSV</Button>}
        {fields && canCreate && <Button onClick={() => setEditing('new')}><Plus size={18} /> Add {noun}</Button>}
      </PageHeader>
      {children}

      <section className="overflow-hidden rounded-2xl border border-line bg-surface">
        {(searchable || filters.length > 0) && (
          <div className="flex flex-wrap gap-2 border-b border-line p-3">
            {searchable && (
              <label className="relative min-w-56 flex-1">
                <span className="sr-only">Search {title.toLowerCase()}</span>
                <Search size={16} className="absolute top-2.5 left-3 text-muted" />
                <input type="search" className={`${inputClass} pl-9`} placeholder={`Search ${title.toLowerCase()}`} value={search} onChange={event => { setSearch(event.target.value); setPage(1) }} />
              </label>
            )}
            {filters.map(filter => (
              <select key={filter.name} aria-label={filter.label} className={`${compactInputClass} max-sm:flex-1`} value={chosen[filter.name] ?? ''} onChange={event => { setChosen({ ...chosen, [filter.name]: event.target.value }); setPage(1) }}>
                <option value="">{filter.label}</option>
                {filter.options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            ))}
          </div>
        )}
        <Load query={list}>
          {data => data.count === 0
            ? <Empty title={filtered ? 'No matches' : `No ${noun} records yet`}>{filtered ? 'Try a different search or clear the filters.' : fields && canCreate ? `Add the first ${noun} to get started.` : 'They will appear here once they are created.'}</Empty>
            : <>
                <Table caption={title} columns={allColumns} rows={data.results} rowKey={row => row.id} onRowClick={onOpen} />
                <Pager page={page} pageSize={PAGE_SIZE} count={data.count} onChange={setPage} />
              </>}
        </Load>
      </section>

      {editing && fields && (
        <Modal title={editing === 'new' ? `Add ${noun}` : `Edit ${nameOf(editing)}`} onClose={close} wide={fields.length > 5}>
          <RecordForm fields={fields} initial={editing === 'new' ? undefined : editing} submitLabel={editing === 'new' ? `Add ${noun}` : 'Save changes'} pending={pending} errors={error?.fields} onSubmit={values => void save(values)} onCancel={close} />
        </Modal>
      )}
      {deleting && <Confirm title={`Delete ${nameOf(deleting)}?`} message={`This removes the ${noun} for everyone and can’t be undone.`} action={`Delete ${noun}`} pending={pending} onClose={() => setDeleting(null)} onConfirm={() => void remove()} />}
    </>
  )
}

export const options = (...values: string[]): Option[] => values.map(value => ({ value, label: value }))
