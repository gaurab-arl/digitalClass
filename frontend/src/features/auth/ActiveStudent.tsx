import { createContext, useContext, useState, type ReactNode } from 'react'
import { useAuth } from './AuthProvider'

/**
 * Students look at their own record; parents look at one child at a time.
 * Pages such as attendance, results and fees read the id from here, so the
 * same page serves both.
 */
const ActiveStudentContext = createContext<{ studentId: string | null; name: string; choose: (id: string) => void }>({ studentId: null, name: '', choose: () => {} })
export const useActiveStudent = () => useContext(ActiveStudentContext)

export function ChildProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [childId, setChildId] = useState(user!.children[0]?.id ?? null)
  const child = user!.children.find(item => item.id === childId)
  const value = user!.role === 'student'
    ? { studentId: user!.profileId, name: user!.fullName, choose: () => {} }
    : { studentId: child?.id ?? null, name: child?.fullName ?? '', choose: setChildId }
  return <ActiveStudentContext value={value}>{children}</ActiveStudentContext>
}
