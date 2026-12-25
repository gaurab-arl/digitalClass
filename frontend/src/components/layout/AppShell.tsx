import { Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Skeleton } from '@/components/ui'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setMenuOpen(false); window.scrollTo(0, 0) }, [pathname])

  return (
    <div className="lg:pl-58">
      <a href="#content" className="fixed top-2 left-2 z-50 -translate-y-16 rounded-lg bg-ink px-4 py-2 font-medium text-surface focus:translate-y-0">Skip to content</a>
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="min-h-dvh">
        <Topbar onMenu={() => setMenuOpen(true)} />
        <main id="content" className="mx-auto max-w-[1320px] px-4 pt-6 pb-16 sm:px-6">
          <Suspense fallback={<Skeleton rows={5} />}><Outlet /></Suspense>
        </main>
      </div>
    </div>
  )
}
