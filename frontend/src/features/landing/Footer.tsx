import { Link } from 'react-router-dom'
import { Logo } from '@/components/layout/Logo'
import { section } from './styles'

const link = 'hover:text-ink hover:underline'

export default function Footer() {
  return (
    <footer className="border-t border-line py-7">
      <div className={`${section} flex flex-wrap items-center justify-between gap-x-10 gap-y-4`}>
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          <a href="#study" className={link}>Study assistant</a><a href="#roles" className={link}>Workspaces</a><a href="#duties" className={link}>Who does what</a><a href="#setup" className={link}>Setup</a><a href="#contact" className={link}>Contact</a>
          <Link to="/login" className={link}>Sign in</Link><Link to="/signup" className={link}>Request an account</Link>
        </nav>
      </div>
    </footer>
  )
}
