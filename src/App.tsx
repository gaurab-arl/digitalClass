import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import { Sparkles } from 'lucide-react'

const LandingPage = lazy(() => import('./pages/LandingPage'))
const AuthPage = lazy(() => import('./pages/auth/AuthPage'))
const WorkspacePage = lazy(() => import('./pages/WorkspacePage'))
const AppShell = lazy(() => import('./components/common/AppShell'))

function LegacyStudentRoute() {
  const { section } = useParams()
  return <Navigate to={`/app/student${section ? `/${section}` : ''}`} replace />
}

function LoadingScreen() {
  return (
    <div className="app-loading" role="status" aria-live="polite">
      <div className="app-loading-card">
        <span className="app-loading-mark" aria-hidden="true"><Sparkles size={22} /></span>
        <strong className="app-loading-brand">Digital<span>Class</span></strong>
        <span className="app-loading-message">Getting your classroom ready</span>
        <span className="app-loading-track" aria-hidden="true"><span /></span>
      </div>
    </div>
  )
}

function AppRoutes() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/signup" element={<AuthPage />} />
        <Route path="/student" element={<LegacyStudentRoute />} />
        <Route path="/student/*" element={<LegacyStudentRoute />} />
        <Route path="/app/:role" element={<AppShell />}>
          <Route index element={<WorkspacePage />} />
          <Route path=":section" element={<WorkspacePage />} />
        </Route>
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </Suspense>
  )
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>
}
