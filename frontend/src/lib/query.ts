import { QueryClient, keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useToast } from '@/components/ui/Toast'
import type { Page } from '@/types'
import { ApiError, request, withParams, type Method, type Params } from './api'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      // Retrying a 403 or 404 never helps; retry once for network trouble only.
      retry: (count, error) => count < 1 && !(error instanceof ApiError && error.status >= 400 && error.status < 500),
    },
  },
})

/** GET one object. Pass null to wait until the path is known. */
export function useGet<T>(path: string | null, params?: Params, keepPrevious = false) {
  const url = path && withParams(path, params)
  return useQuery<T, ApiError>({
    queryKey: [url],
    queryFn: () => request<T>('GET', url!),
    enabled: Boolean(url),
    placeholderData: keepPrevious ? keepPreviousData : undefined,
  })
}

/** GET one page of a list. The old rows stay on screen while the next page or search loads. */
export const usePage = <T>(path: string | null, params?: Params) => useGet<Page<T>>(path, params, true)

/** GET a short list in full, as a plain array. */
export function useAll<T>(path: string | null, params?: Params) {
  const query = useGet<Page<T>>(path, { pageSize: 200, ...params })
  return { ...query, items: query.data?.results ?? [] }
}

type SendInput = { method: Method; path: string; body?: unknown; success?: string }

/** Any write. Refreshes what is on screen afterwards and reports the outcome. */
export function useSend() {
  const client = useQueryClient()
  const toast = useToast()
  const mutation = useMutation<unknown, ApiError, SendInput>({
    mutationFn: ({ method, path, body }) => request(method, path, body),
    onSuccess: async (_, { success }) => {
      await client.invalidateQueries()
      if (success) toast(success)
    },
    onError: error => {
      if (Object.keys(error.fields).length === 0) toast(error.message, 'bad')
    },
  })
  return {
    pending: mutation.isPending,
    error: mutation.error,
    reset: mutation.reset,
    /** Resolves to the response, or undefined if the request failed (already reported). */
    send: async <T = unknown>(method: Method, path: string, body?: unknown, success?: string) => {
      try {
        return (await mutation.mutateAsync({ method, path, body, success })) as T
      } catch {
        return undefined
      }
    },
  }
}
