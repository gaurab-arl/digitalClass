/**
 * The only place that talks to the backend.
 *
 * With VITE_USE_MOCKS=true, requests are answered by src/mocks/server.ts, which
 * implements the same paths and payloads. Turn it off and nothing else in the
 * app changes: the same calls go to Django.
 */
export const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true'
const BASE = import.meta.env.VITE_API_URL ?? '/api/v1'

export type Method = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'
export type Params = Record<string, string | number | boolean | undefined | null>

export class ApiError extends Error {
  status: number
  /** Django REST Framework field errors, camelCased: { email: 'Already in use.' } */
  fields: Record<string, string>
  constructor(status: number, message: string, fields: Record<string, string> = {}) {
    super(message)
    this.status = status
    this.fields = fields
  }
}

const toCamel = (key: string) => key.replace(/_([a-z0-9])/g, (_, c: string) => c.toUpperCase())
const toSnake = (key: string) => key.replace(/[A-Z]/g, c => `_${c.toLowerCase()}`)

function mapKeys(value: unknown, convert: (key: string) => string): unknown {
  if (Array.isArray(value)) return value.map(item => mapKeys(item, convert))
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [convert(key), mapKeys(item, convert)]))
  }
  return value
}

export function withParams(path: string, params: Params = {}) {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') search.set(toSnake(key), String(value))
  }
  const query = search.toString()
  return query ? `${path}?${query}` : path
}

const csrfToken = () => document.cookie.match(/(?:^|; )csrftoken=([^;]+)/)?.[1] ?? ''

export async function request<T>(method: Method, path: string, body?: unknown): Promise<T> {
  if (USE_MOCKS) {
    const { handle } = await import('@/mocks/server')
    return handle(method, path, body) as Promise<T>
  }

  const isForm = body instanceof FormData
  const headers: Record<string, string> = { Accept: 'application/json' }
  if (method !== 'GET') headers['X-CSRFToken'] = csrfToken()
  if (body !== undefined && !isForm) headers['Content-Type'] = 'application/json'

  let response: Response
  try {
    response = await fetch(BASE + path, {
      method,
      headers,
      credentials: 'include',
      body: isForm ? (body as FormData) : body === undefined ? undefined : JSON.stringify(mapKeys(body, toSnake)),
    })
  } catch {
    throw new ApiError(0, 'Can’t reach the server. Check your connection and try again.')
  }

  const data: unknown = response.status === 204 ? null : await response.json().catch(() => null)
  if (!response.ok) throw toApiError(response.status, data)
  return mapKeys(data, toCamel) as T
}

/** DRF sends either { detail: '...' } or { field: ['...'] }. */
function toApiError(status: number, data: unknown) {
  const fields: Record<string, string> = {}
  let message = ''
  if (data && typeof data === 'object') {
    for (const [key, value] of Object.entries(data)) {
      const text = Array.isArray(value) ? String(value[0]) : String(value)
      if (key === 'detail' || key === 'non_field_errors') message = text
      else fields[toCamel(key)] = text
    }
  }
  if (!message) message = Object.values(fields)[0] ?? 'Something went wrong on the server. Try again in a moment.'
  return new ApiError(status, message, fields)
}

export function uploadFile(file: File) {
  const form = new FormData()
  form.append('file', file)
  return request<import('@/types').FileRef>('POST', '/files/', form)
}

/** Every row of a paginated list, for exports. */
export async function fetchAll<T>(path: string, params: Params = {}) {
  const rows: T[] = []
  for (let page = 1, more = true; more; page++) {
    const result = await request<import('@/types').Page<T>>('GET', withParams(path, { ...params, page, pageSize: 200 }))
    rows.push(...result.results)
    more = Boolean(result.next)
  }
  return rows
}
