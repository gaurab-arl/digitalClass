import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/layout/Logo'
import { useAuth } from '@/features/auth/AuthProvider'
import { cn } from '@/lib/format'

const links = [['#study', 'Study assistant'], ['#roles', 'Workspaces'], ['#duties', 'Who does what'], ['#setup', 'Setup'], ['#contact', 'Contact']]
const item = 'flex min-h-10 items-center rounded-full px-3.5 font-medium text-night hover:bg-[#e7e8ff]'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user } = useAuth()
  return (
    <header className="sticky top-3 z-30 mx-auto mt-3 w-[min(1180px,calc(100%-24px))]">
      <div className="relative flex h-16 items-center justify-between gap-3 rounded-full border border-white bg-white/90 pr-3 pl-3 backdrop-blur-xl [&_*]:text-night">
        <Logo />
        <button type="button" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-full lg:hidden">{open ? <X size={21} /> : <Menu size={21} />}</button>
        <div className={cn('items-center gap-1 lg:flex lg:flex-1 lg:justify-end', open ? 'absolute inset-x-0 top-18 grid rounded-3xl bg-white p-4 shadow-lift' : 'hidden')}>
          <nav aria-label="Main" className="lg:mx-auto lg:flex">{links.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)} className={item}>{label}</a>)}</nav>
          {user
            ? <><Link to="/login" className={item}>Switch account</Link><Link to="/app" className="flex min-h-10 items-center justify-center rounded-full bg-night px-5 font-semibold !text-white">Open your workspace</Link></>
            : <><Link to="/login" className={item}>Sign in</Link><Link to="/signup" className="flex min-h-10 items-center justify-center rounded-full bg-night px-5 font-semibold !text-white">Get started</Link></>}
        </div>
      </div>
    </header>
  )
}
