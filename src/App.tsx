import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { Suspense, lazy } from 'react'

const LandingPage = lazy(() => import('./pages/LandingPage'))
const AuthPage = lazy(() => import('./pages/auth/AuthPage'))
const WorkspacePage = lazy(() => import('./pages/WorkspacePage'))
const AiLearningPage = lazy(() => import('./pages/AiLearningPage'))
const AppShell = lazy(() => import('./components/AppShell'))

function LegacyStudentRoute() {
  const { section } = useParams()
  return <Navigate to={`/app/student${section ? `/${section}` : ''}`} replace />
}

function AppRoutes() {
  return (
    <Suspense fallback={<div className="app-loading">DigitalClass</div>}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/signup" element={<AuthPage />} />
        <Route path="/student" element={<LegacyStudentRoute />} />
        <Route path="/student/*" element={<LegacyStudentRoute />} />
        <Route path="/app/:role" element={<AppShell />}>
          <Route index element={<WorkspacePage />} />
          <Route path="ai/:tool" element={<AiLearningPage />} />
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
