export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

export const cn = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ')

export const money = (amount: number) => `Rs ${amount.toLocaleString('en-IN')}`
export const initials = (name: string) => name.replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s/, '').split(' ').map(part => part[0]).slice(0, 2).join('')
export const firstName = (name: string) => name.replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s/, '').split(' ')[0]
export const plural = (count: number, one: string, many = `${one}s`) => `${count.toLocaleString()} ${count === 1 ? one : many}`
export const fileSize = (bytes: number) => (bytes > 1_048_576 ? `${(bytes / 1_048_576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`)

/** on_leave → On leave */
export const words = (value: string) => {
  const text = value.replaceAll('_', ' ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** attendanceRate → Attendance rate */
export const heading = (key: string) => words(key.replace(/[A-Z]/g, char => ` ${char.toLowerCase()}`))

/** Local calendar day as YYYY-MM-DD (toISOString would shift it to UTC). */
export function isoDay(date = new Date()) {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}
export function addDays(date: Date, days: number) {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}
/** Date-only strings are read as local days, not UTC midnights. */
const parse = (value: string) => new Date(value.length === 10 ? `${value}T00:00:00` : value)

export const day = (value: string) => parse(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
export const shortDay = (value: string) => parse(value).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
export const time = (value: string) => parse(value).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
/** '14:30' → '2:30 PM' */
export const clock = (value: string) => {
  const [h, m] = value.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}
export const toMinutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3, 5))

const dayGap = (value: string) => Math.round((parse(isoDay(parse(value))).getTime() - parse(isoDay()).getTime()) / 86_400_000)

export function due(value: string | null) {
  if (!value) return 'No due date'
  const gap = dayGap(value)
  const name = gap === 0 ? 'today' : gap === 1 ? 'tomorrow' : gap === -1 ? 'yesterday' : shortDay(value)
  return `Due ${name}, ${time(value)}`
}

export function ago(value: string) {
  const minutes = Math.round((Date.now() - parse(value).getTime()) / 60_000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes} min ago`
  if (minutes < 60 * 24 && dayGap(value) === 0) return `${Math.round(minutes / 60)} h ago`
  if (dayGap(value) === -1) return 'Yesterday'
  return day(value)
}

/** For the middle of a sentence: 'updated yesterday', but '23 Dec 2026' keeps its capital. */
export const agoInline = (value: string) => ago(value).replace(/^(Yesterday|Just)/, word => word.toLowerCase())

export function downloadCsv(name: string, rows: (string | number)[][]) {
  const cell = (value: string | number) => {
    const text = String(value)
    // A leading = + - @ would run as a formula when opened in Excel.
    const safe = typeof value === 'string' && /^[=+\-@]/.test(text) ? `'${text}` : text
    return `"${safe.replaceAll('"', '""')}"`
  }
  const blob = new Blob(['\uFEFF' + rows.map(row => row.map(cell).join(',')).join('\n')], { type: 'text/csv' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = name
  link.click()
  URL.revokeObjectURL(link.href)
}
