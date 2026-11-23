import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { buttonClass } from './styles'

/* ---------- Logo ---------- */

type LogoProps = {
  dark?: boolean // use light wordmark on dark backgrounds
}

export function Logo({ dark = false }: LogoProps) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5 max-[400px]:gap-2" aria-label="DigitalClass home">
      <img src="/images/logo.png" alt="" className="h-10 w-10 rounded-full max-[400px]:h-9 max-[400px]:w-9" />
      <span className={`text-[19px] font-extrabold tracking-[-.04em] max-[400px]:text-[17px] ${dark ? 'text-white' : 'text-[#1b1744]'}`}>
        Digital<span className={dark ? 'text-[#a9a3ff]' : 'text-[#4f46e5]'}>Class</span>
      </span>
    </Link>
  )
}

/* ---------- Navbar ---------- */

const featureLinks = [
  { href: '#ai-assistant', title: 'AI Study Assistant', detail: 'Help and study recommendations when class gets stuck.' },
  { href: '#smart-classes', title: 'Smart Classes', detail: 'Notes, assignments and live classes in one place.' },
  { href: '#track-progress', title: 'Track Progress', detail: 'A clear view of performance across the semester.' },
]

const resourceLinks = [
  { href: '#about', title: 'Why DigitalClass', detail: 'The problem it solves for a modern classroom.' },
  { href: '/signup', title: 'For students', detail: 'A workspace for classes, quizzes and study plans.' },
  { href: '/login', title: 'Open a workspace', detail: 'Preview the tools your school day actually uses.' },
]

const navLinkClass =
  'inline-flex h-10 items-center rounded-full px-4 text-[14.5px] font-semibold text-[#514d72] transition hover:bg-[#f1efff] hover:text-[#1b1744]'
const dropPanelClass =
  'absolute top-12 left-0 z-30 w-[280px] rounded-2xl border border-[#ece9fb] bg-white p-2 shadow-[0_20px_44px_rgba(62,52,130,.14)] max-[760px]:static max-[760px]:mt-1 max-[760px]:w-auto max-[760px]:shadow-none'
const dropItemClass = 'block rounded-xl px-3 py-2.5 transition hover:bg-[#f4f1ff]'

function DropItem({ title, detail }: { title: string; detail: string }) {
  return (
    <>
      <strong className="block text-[13.5px] text-[#1b1744]">{title}</strong>
      <small className="mt-0.5 block text-xs leading-[1.4] text-[#7a7696]">{detail}</small>
    </>
  )
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [drop, setDrop] = useState<'features' | 'resources' | null>(null)

  function closeMenus() {
    setMenuOpen(false)
    setDrop(null)
  }

  return (<>

    <header className="sticky top-4 z-30 mx-auto mt-4 w-[min(1180px,calc(100%-32px))]">
      <div className="relative flex h-16 items-center gap-3 rounded-full border border-white/90 bg-white/75 pr-3 pl-5 shadow-[0_12px_36px_rgba(70,60,150,.1)] backdrop-blur-xl max-[760px]:rounded-3xl max-[400px]:gap-2 max-[400px]:pr-2 max-[400px]:pl-3">
        <Logo />

        <button
          className="hidden size-10 place-items-center rounded-full border-0 bg-[#f1efff] text-[#1b1744] max-[760px]:ml-auto max-[760px]:grid"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => { setMenuOpen(!menuOpen); setDrop(null) }}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <div
          className={`flex min-w-0 flex-1 items-center max-[760px]:absolute max-[760px]:top-[72px] max-[760px]:right-0 max-[760px]:left-0 max-[760px]:max-h-[calc(100vh-112px)] max-[760px]:overflow-y-auto max-[760px]:overscroll-contain max-[760px]:flex-col max-[760px]:items-stretch max-[760px]:rounded-3xl max-[760px]:border max-[760px]:border-white/90 max-[760px]:bg-white max-[760px]:p-3 max-[760px]:shadow-[0_20px_44px_rgba(50,40,110,.14)] ${menuOpen ? 'max-[760px]:flex' : 'max-[760px]:hidden'}`}
        >
          <nav className="mx-auto flex items-center gap-1 max-[760px]:mx-0 max-[760px]:flex-col max-[760px]:items-stretch" aria-label="Main">
            <div className="relative">
              <button
                className={`${navLinkClass} gap-1 border-0 bg-transparent max-[760px]:w-full ${drop === 'features' ? 'bg-[#f1efff] text-[#1b1744]' : ''}`}
                aria-expanded={drop === 'features'}
                onClick={() => setDrop(drop === 'features' ? null : 'features')}
              >
                Features <ChevronDown size={15} className={`transition ${drop === 'features' ? 'rotate-180' : ''}`} />
              </button>
              {drop === 'features' && (
                <div className={dropPanelClass}>
                  {featureLinks.map(item => (
                    <a className={dropItemClass} key={item.href} href={item.href} onClick={closeMenus}>
                      <DropItem title={item.title} detail={item.detail} />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a className={navLinkClass} href="#about" onClick={closeMenus}>About</a>

            <div className="relative">
              <button
                className={`${navLinkClass} gap-1 border-0 bg-transparent max-[760px]:w-full ${drop === 'resources' ? 'bg-[#f1efff] text-[#1b1744]' : ''}`}
                aria-expanded={drop === 'resources'}
                onClick={() => setDrop(drop === 'resources' ? null : 'resources')}
              >
                Resources <ChevronDown size={15} className={`transition ${drop === 'resources' ? 'rotate-180' : ''}`} />
              </button>
              {drop === 'resources' && (
                <div className={dropPanelClass}>
                  {resourceLinks.map(item =>
                    item.href.startsWith('/') ? (
                      <Link className={dropItemClass} key={item.title} to={item.href} onClick={closeMenus}>
                        <DropItem title={item.title} detail={item.detail} />
                      </Link>
                    ) : (
                      <a className={dropItemClass} key={item.title} href={item.href} onClick={closeMenus}>
                        <DropItem title={item.title} detail={item.detail} />
                      </a>
                    ),
                  )}
                </div>
              )}
            </div>

            <a className={navLinkClass} href="#contact" onClick={closeMenus}>Contact</a>
          </nav>

          <div className="flex items-center gap-1 max-[760px]:mt-2 max-[760px]:justify-end">
            <Link className={navLinkClass} to="/login" onClick={closeMenus}>Sign in</Link>
            <Link className={buttonClass} to="/signup" onClick={closeMenus}>
              Get started <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </header>


  </>
  )
}

/* ---------- Footer ---------- */

const footerColumns = [
  {
    title: 'Product',
    links: [
      { label: 'AI Study Assistant', href: '#ai-assistant' },
      { label: 'Smart Classes', href: '#smart-classes' },
      { label: 'Track Progress', href: '#track-progress' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' },
      { label: 'Features', href: '#features' },
    ],
  },
]

export function Footer() {
  return (
    <>
      <footer className="mx-auto mt-8 w-[min(1180px,calc(100%-32px))] overflow-hidden rounded-[32px] bg-[#1b1744] px-10 pt-12 pb-6 text-white max-[760px]:px-6 max-[560px]:rounded-[24px] max-[560px]:px-5 max-[560px]:pt-8">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 max-[980px]:grid-cols-2 max-[560px]:grid-cols-1">
          <div>
            <Logo dark />
            <p className="mt-4 mb-0 max-w-[280px] text-sm leading-[1.65] text-white/60">
              An AI-powered classroom for modern education. Learn smarter, together.
            </p>

          </div>

          {footerColumns.map(col => (
            <div key={col.title}>
              <h3 className="m-0 mb-4 text-[13px] font-bold tracking-[.08em] text-white/45 uppercase">{col.title}</h3>
              <ul className="m-0 grid list-none gap-2.5 p-0">
                {col.links.map(link => (
                  <li key={link.label}>
                    <a className="text-sm text-white/80 transition hover:text-white" href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="m-0 mb-4 text-[13px] font-bold tracking-[.08em] text-white/45 uppercase">Account</h3>
            <ul className="m-0 grid list-none gap-2.5 p-0">
              <li><Link className="text-sm text-white/80 transition hover:text-white" to="/login">Sign in</Link></li>
              <li><Link className="text-sm text-white/80 transition hover:text-white" to="/signup">Create account</Link></li>
            </ul>
          </div>
        </div>


      </footer>
      <div className='h-10 w-full'>

      </div></>
  )
}