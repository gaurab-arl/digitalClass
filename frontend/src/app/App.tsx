import { QueryClientProvider } from '@tanstack/react-query'
import { Component, Suspense, lazy, type ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AppShell from '@/components/layout/AppShell'
import { Logo } from '@/components/layout/Logo'
import { Button } from '@/components/ui'
import { ToastProvider } from '@/components/ui/Toast'
import { AuthProvider, useAuth } from '@/features/auth/AuthProvider'
import { ChildProvider } from '@/features/auth/ActiveStudent'
import { queryClient } from '@/lib/query'
import NotFound from './NotFound'
import { pages } from './pages'

const LandingPage = lazy(() => import('@/features/landing/LandingPage'))
const LoginPage = lazy(() => import('@/features/auth/LoginPage'))
const RegisterPage = lazy(() => import('@/features/auth/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('@/features/auth/ForgotPasswordPage'))

function LoadingScreen() {
  return (
    <div role="status" className="grid min-h-dvh place-content-center justify-items-center gap-4">
      <Logo />
      <span className="text-muted">Opening your classroom</span>
    </div>
  )
}

/** Signed-out visitors go to sign-in, then come back to the page they asked for. */
function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const { pathname } = useLocation()
  if (loading) return <LoadingScreen />
  if (!user) return <Navigate to="/login" replace state={{ from: pathname }} />
  return <ChildProvider>{children}</ChildProvider>
}

function Workspace() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route element={<AppShell />}>
        {pages.filter(page => page.roles.includes(user!.role)).map(({ path, element: Page }) => <Route key={path} path={path} element={<Page />} />)}
        {/* Links from the previous version looked like /app/student/assignments. */}
        {['student', 'teacher', 'hod', 'parent', 'admin'].map(role => <Route key={role} path={`${role}/*`} element={<Navigate to="/app" replace />} />)}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="grid min-h-dvh place-content-center justify-items-center gap-4 p-6 text-center">
        <h1 className="text-3xl">This page stopped working</h1>
        <p>Reload to try again. Anything you already saved is safe.</p>
        <Button onClick={() => location.reload()}>Reload page</Button>
      </div>
    )
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ToastProvider>
          <BrowserRouter>
            <AuthProvider>
              <Suspense fallback={<LoadingScreen />}>
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<RegisterPage />} />
                  <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                  <Route path="/app/*" element={<RequireAuth><Workspace /></RequireAuth>} />
                  <Route path="*" element={<div className="grid min-h-dvh place-items-center"><NotFound /></div>} />
                </Routes>
              </Suspense>
            </AuthProvider>
          </BrowserRouter>
        </ToastProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  )
}
