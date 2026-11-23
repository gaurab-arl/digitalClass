import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { buttonClass } from './styles'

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

const dropPanelClass =
  'absolute top-11 left-0 z-30 w-[260px] rounded-2xl border border-white/80 bg-white/[.96] p-2 shadow-[0_18px_40px_rgba(62,52,130,.12)] max-[760px]:static max-[760px]:w-auto max-[760px]:shadow-none'
const dropItemClass = 'block rounded-[10px] px-3 py-2.5 hover:bg-[#f4f1ff]'
const navLinkClass =
  'inline-flex h-10 items-center rounded-[10px] px-3 text-[14.5px] font-semibold text-[#514d72] hover:bg-white/55 hover:text-[#1b1744]'
const dropTriggerClass =
  'inline-flex h-10 items-center gap-1 rounded-[10px] border-0 bg-transparent px-3 text-[14.5px] font-semibold text-[#514d72] hover:bg-white/55 hover:text-[#1b1744]'

function DropItemContent({ title, detail }: { title: string; detail: string }) {
  return (
    <>
      <strong className="block text-[13.5px]">{title}</strong>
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

  return (
    <header className="relative z-20 mx-auto flex h-[78px] w-[min(1180px,calc(100%-40px))] items-center gap-[18px]">
      {/* <BrandMark /> */}
      <button
        className="hidden size-[42px] place-items-center rounded-xl border-0 bg-white text-[#1b1744] max-[760px]:ml-auto max-[760px]:grid"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={() => { setMenuOpen(!menuOpen); setDrop(null) }}
      >
        {menuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      <div className={`flex min-w-0 flex-1 items-center max-[760px]:absolute max-[760px]:top-[68px] max-[760px]:right-0 max-[760px]:left-0 max-[760px]:flex-col max-[760px]:items-stretch max-[760px]:rounded-[18px] max-[760px]:bg-white max-[760px]:p-3 max-[760px]:shadow-[0_16px_40px_rgba(50,40,110,.12)] ${menuOpen ? 'max-[760px]:flex' : 'max-[760px]:hidden'}`}>
        <nav className="ml-7 flex items-center gap-1 max-[760px]:ml-0 max-[760px]:flex-col max-[760px]:items-stretch" aria-label="Main">
          <div className="relative">
            <button
              className={`${dropTriggerClass} ${drop === 'features' ? 'bg-white/55 text-[#1b1744]' : ''}`}
              aria-expanded={drop === 'features'}
              onClick={() => setDrop(drop === 'features' ? null : 'features')}
            >
              Features <ChevronDown size={15} />
            </button>
            {drop === 'features' && (
              <div className={dropPanelClass}>
                {featureLinks.map(item => (
                  <a className={dropItemClass} key={item.href} href={item.href} onClick={closeMenus}>
                    <DropItemContent title={item.title} detail={item.detail} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <a className={navLinkClass} href="#about" onClick={closeMenus}>About</a>

          <div className="relative">
            <button
              className={`${dropTriggerClass} ${drop === 'resources' ? 'bg-white/55 text-[#1b1744]' : ''}`}
              aria-expanded={drop === 'resources'}
              onClick={() => setDrop(drop === 'resources' ? null : 'resources')}
            >
              Resources <ChevronDown size={15} />
            </button>
            {drop === 'resources' && (
              <div className={dropPanelClass}>
                {resourceLinks.map(item =>
                  item.href.startsWith('/') ? (
                    <Link className={dropItemClass} key={item.title} to={item.href} onClick={closeMenus}>
                      <DropItemContent title={item.title} detail={item.detail} />
                    </Link>
                  ) : (
                    <a className={dropItemClass} key={item.title} href={item.href} onClick={closeMenus}>
                      <DropItemContent title={item.title} detail={item.detail} />
                    </a>
                  ),
                )}
              </div>
            )}
          </div>

          <a className={navLinkClass} href="#contact" onClick={closeMenus}>Contact</a>
        </nav>

        <div className="ml-auto flex items-center gap-2 max-[760px]:mt-2 max-[760px]:justify-end">
          <Link className="px-3 text-[14.5px] font-bold text-[#3d3860] hover:text-[#4f46e5]" to="/login" onClick={closeMenus}>Sign in</Link>
          <Link className={buttonClass} to="/signup" onClick={closeMenus}>Get started <ArrowRight size={15} /></Link>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="mx-auto flex w-[min(1180px,calc(100%-48px))] items-center gap-[18px] py-[18px] pb-7 text-[13px] text-[#8a86a2] max-[760px]:flex-wrap">
      {/* <BrandMark /> */}
      <p>Learn smarter, together.</p>
      <nav className="ml-auto flex gap-4 max-[760px]:order-3 max-[760px]:ml-0 max-[760px]:w-full">
        <a className="hover:text-[#4f46e5]" href="#features">Features</a>
        <a className="hover:text-[#4f46e5]" href="#about">About</a>
        <a className="hover:text-[#4f46e5]" href="#contact">Contact</a>
        <Link className="hover:text-[#4f46e5]" to="/login">Sign in</Link>
      </nav>
    </footer>
  )
}
