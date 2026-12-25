import { useQueryClient } from '@tanstack/react-query'
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { request } from '@/lib/api'
import type { User } from '@/types'

type Auth = {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  setUser: (user: User) => void
}

const AuthContext = createContext<Auth | null>(null)
export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth must be used inside AuthProvider')
  return auth
}

/** The role always comes from the server. Nothing in the browser can change it. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const client = useQueryClient()

  useEffect(() => {
    request<User>('GET', '/auth/me/').then(setUser, () => setUser(null)).finally(() => setLoading(false))
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const next = await request<User>('POST', '/auth/login/', { email, password })
    client.clear()
    setUser(next)
  }, [client])

  const logout = useCallback(async () => {
    await request('POST', '/auth/logout/').catch(() => null)
    setUser(null)
    client.clear()
  }, [client])

  return <AuthContext value={{ user, loading, login, logout, setUser }}>{children}</AuthContext>
}
