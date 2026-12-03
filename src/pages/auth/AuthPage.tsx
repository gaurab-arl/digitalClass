import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail, Sparkles, User } from 'lucide-react'
import gsap from 'gsap'
import { demoProfileNames, roleOptions } from '../../data/platform'
import type { RoleId } from '../../data/platform'
import { Logo } from '../landingpage/NavFooter'

function GoogleIcon() {
  return <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.8H9v3.4h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5Z"/><path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.6-1.9.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 0 0 9 18Z"/><path fill="#FBBC05" d="M3.9 10.7A5.4 5.4 0 0 1 3.6 9c0-.6.1-1.2.3-1.7V5H.9A9 9 0 0 0 0 9c0 1.4.3 2.8.9 4l3-2.3Z"/><path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 0 0 .9 5l3 2.3C4.6 5.2 6.6 3.6 9 3.6Z"/></svg>
}
function GithubIcon() {
  return <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0a8 8 0 0 0-2.5 15.6c.4.1.5-.2.5-.4v-1.5c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.1-.9-1.1-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.2 1.9.9 2.3.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-3.9 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8a7.7 7.7 0 0 1 4 0c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.5.8 1.2.8 2.1 0 3-1.9 3.7-3.6 3.9.3.3.6.8.6 1.5v2.2c0 .2.1.5.5.4A8 8 0 0 0 8 0Z"/></svg>
}
function MicrosoftIcon() {
  return <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="#f25022" d="M0 0h7.5v7.5H0z"/><path fill="#7fba00" d="M8.5 0H16v7.5H8.5z"/><path fill="#00a4ef" d="M0 8.5h7.5V16H0z"/><path fill="#ffb900" d="M8.5 8.5H16V16H8.5z"/></svg>
}

export default function AuthPage() {
  const isSignup = useLocation().pathname === '/signup'
  const navigate = useNavigate()
  const [role, setRole] = useState<RoleId>('student')
  const [showPassword, setShowPassword] = useState(false)
  const [socialNote, setSocialNote] = useState('')
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!rootRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-auth-enter]',
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out' },
      )
      gsap.fromTo(
        '[data-auth-visual]',
        { scale: 1.04, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.9, ease: 'power2.out' },
      )
    }, rootRef)
    return () => ctx.revert()
  }, [isSignup])

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') || '')
    const name = isSignup
      ? String(form.get('name') || '')
      : localStorage.getItem('digitalclass-name') || demoProfileNames[role] || email.split('@')[0].replace(/[._-]/g, ' ')
    localStorage.setItem('digitalclass-name', name.trim() || 'Gaurab Aryal')
    navigate(`/app/${role}`)
  }

  return (
    <main
      ref={rootRef}
      className="relative grid min-h-screen grid-cols-[1.02fr_.98fr] overflow-hidden bg-gradient-to-br from-[#F3F4FF] via-[#EEF0FF] to-[#E5D9FF] text-[#161933] max-[980px]:grid-cols-1"
    >
      {/* Atmospheric sky & warm peach glow */}
      <div
        className="pointer-events-none absolute -top-28 -left-24 size-[420px] rounded-full bg-[#FDE4D8]/60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-120px] left-[28%] size-[360px] rounded-full bg-[#7C8CF8]/20 blur-3xl"
        aria-hidden="true"
      />

      {/* Left: Form side */}
      <section className="relative z-10 flex flex-col justify-between px-8 py-7 max-[560px]:px-5">
        <header className="flex items-center justify-between" data-auth-enter>
          <Logo />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E1E4F3] bg-white/85 px-3.5 py-2 text-xs font-bold text-[#4D588D] backdrop-blur transition hover:border-[#7686F5] hover:text-[#161933]"
          >
            <ArrowLeft size={14} /> Back home
          </Link>
        </header>

        <div className="mx-auto my-8 w-full max-w-[430px]" data-auth-enter>
          <div className="rounded-[28px] border border-white/95 bg-white/92 p-8 shadow-[0_24px_60px_rgba(22,25,51,0.08)] backdrop-blur-xl max-[560px]:p-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF0FF] px-3 py-1 text-[11px] font-extrabold tracking-[0.06em] text-[#6E7BF2] uppercase">
              <Sparkles size={12} /> {isSignup ? 'Join DigitalClass' : 'Welcome back'}
            </span>
            <h1 className="mt-3.5 mb-1.5 [font-family:'Manrope',sans-serif] text-[30px] leading-[1.12] font-extrabold tracking-[-0.035em] text-[#161933]">
              {isSignup ? 'Create your account' : 'Sign in to continue'}
            </h1>
            <p className="mt-0 mb-6 text-sm leading-[1.55] text-[#555C78]">
              {isSignup
                ? 'Set up your classroom workspace in seconds.'
                : 'Pick your workspace role and step right back into class.'}
            </p>

            <form className="grid gap-3.5 text-left" onSubmit={submit}>
              {isSignup && (
                <label className="relative block">
                  <User className="absolute top-[15px] left-3.5 text-[#6B7280]" size={16} />
                  <span className="sr-only">Full name</span>
                  <input
                    className="min-h-12 w-full rounded-[14px] border border-[#E1E4F3] bg-[#F3F4FF]/70 px-[14px] pl-[42px] text-sm font-medium text-[#161933] outline-none transition focus:border-[#7686F5] focus:bg-white focus:shadow-[0_0_0_3px_rgba(118,134,245,0.16)]"
                    name="name"
                    type="text"
                    required
                    placeholder="Full name"
                    autoComplete="name"
                  />
                </label>
              )}

              <label className="relative block">
                <Mail className="absolute top-[15px] left-3.5 text-[#6B7280]" size={16} />
                <span className="sr-only">Email address</span>
                <input
                  className="min-h-12 w-full rounded-[14px] border border-[#E1E4F3] bg-[#F3F4FF]/70 px-[14px] pl-[42px] text-sm font-medium text-[#161933] outline-none transition focus:border-[#7686F5] focus:bg-white focus:shadow-[0_0_0_3px_rgba(118,134,245,0.16)]"
                  name="email"
                  type="email"
                  required
                  placeholder="Email address"
                  autoComplete="email"
                />
              </label>

              <label className="relative block">
                <Lock className="absolute top-[15px] left-3.5 text-[#6B7280]" size={16} />
                <span className="sr-only">Password</span>
                <input
                  className="min-h-12 w-full rounded-[14px] border border-[#E1E4F3] bg-[#F3F4FF]/70 px-[14px] pr-12 pl-[42px] text-sm font-medium text-[#161933] outline-none transition focus:border-[#7686F5] focus:bg-white focus:shadow-[0_0_0_3px_rgba(118,134,245,0.16)]"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  placeholder="Password"
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                />
                <button
                  className="absolute top-2 right-2 grid size-8 place-items-center rounded-lg border-0 bg-transparent text-[#555C78] hover:bg-[#EEF0FF] hover:text-[#161933]"
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </label>

              <label className="grid gap-1.5 text-left text-xs font-bold tracking-[0.02em] text-[#4D588D]">
                Continue as
                <select
                  className="min-h-12 w-full rounded-[14px] border border-[#E1E4F3] bg-[#F3F4FF]/70 px-[14px] text-sm font-semibold text-[#161933] outline-none transition focus:border-[#7686F5] focus:bg-white focus:shadow-[0_0_0_3px_rgba(118,134,245,0.16)]"
                  aria-label="Workspace role"
                  value={role}
                  onChange={event => setRole(event.target.value as RoleId)}
                >
                  {roleOptions.map(option => (
                    <option value={option.id} key={option.id}>{option.label}</option>
                  ))}
                </select>
              </label>

              <button
                className="mt-1.5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-0 bg-[#161933] px-5 text-sm font-bold text-white shadow-[0_12px_26px_rgba(22,25,51,0.2)] transition hover:-translate-y-0.5 hover:bg-[#1E2240]"
                type="submit"
              >
                {isSignup ? 'Create account' : 'Sign in'} <ArrowRight size={16} />
              </button>
            </form>

            <div className="my-5 mb-3.5 flex items-center gap-3 text-xs font-medium text-[#6B7280] before:h-px before:flex-1 before:bg-[#E1E4F3] before:content-[''] after:h-px after:flex-1 after:bg-[#E1E4F3] after:content-['']">
              or continue with
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <button
                className="grid h-11 place-items-center rounded-[14px] border border-[#E1E4F3] bg-white text-[#161933] transition hover:-translate-y-0.5 hover:border-[#7686F5] hover:bg-[#F3F4FF]"
                type="button"
                aria-label="Continue with Google"
                onClick={() => setSocialNote('Social sign-in is a preview. Use email to open the demo workspace.')}
              >
                <GoogleIcon />
              </button>
              <button
                className="grid h-11 place-items-center rounded-[14px] border border-[#E1E4F3] bg-white text-[#161933] transition hover:-translate-y-0.5 hover:border-[#7686F5] hover:bg-[#F3F4FF]"
                type="button"
                aria-label="Continue with GitHub"
                onClick={() => setSocialNote('Social sign-in is a preview. Use email to open the demo workspace.')}
              >
                <GithubIcon />
              </button>
              <button
                className="grid h-11 place-items-center rounded-[14px] border border-[#E1E4F3] bg-white text-[#161933] transition hover:-translate-y-0.5 hover:border-[#7686F5] hover:bg-[#F3F4FF]"
                type="button"
                aria-label="Continue with Microsoft"
                onClick={() => setSocialNote('Social sign-in is a preview. Use email to open the demo workspace.')}
              >
                <MicrosoftIcon />
              </button>
            </div>

            {socialNote && (
              <p className="mt-2.5 mb-0 rounded-xl bg-[#EEF0FF] px-3 py-2 text-center text-xs leading-[1.45] text-[#4D588D]" role="status">
                {socialNote}
              </p>
            )}

            <p className="mt-5 mb-0 text-center text-sm text-[#555C78]">
              {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
              <Link className="font-bold text-[#6E7BF2] hover:text-[#4D588D]" to={isSignup ? '/login' : '/signup'}>
                {isSignup ? 'Sign in' : 'Sign up'}
              </Link>
            </p>
          </div>
        </div>

        <p className="m-0 text-center text-xs text-[#555C78]" data-auth-enter>
          Demo workspace preview · Session stays local in your browser.
        </p>
      </section>

      {/* Right: Harmonized Twilight Visual Panel */}
      <section className="relative p-5 pl-0 max-[980px]:min-h-[360px] max-[980px]:p-5 max-[980px]:pt-0">
        <div
          data-auth-visual
          className="relative h-full min-h-[600px] overflow-hidden rounded-[28px] border border-white/80 bg-gradient-to-b from-[#EEF0FF] via-[#D8DEFF] to-[#4D588D] shadow-[0_24px_60px_rgba(22,25,51,0.14)] max-[980px]:min-h-[340px]"
        >
          <img
            className="absolute inset-0 h-full w-full object-cover object-center"
            src="/images/person.png"
            alt="A student looking out toward the city skyline"
          />
          {/* Soft sky-to-twilight atmospheric glaze so the illustration blends with the form side */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#14162E]/85 via-[#4D588D]/20 to-[#EEF0FF]/25"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-10 right-10 size-48 rounded-full bg-[#FDE4D8]/35 blur-2xl"
            aria-hidden="true"
          />

          <div className="absolute inset-x-7 bottom-7 z-10 rounded-2xl border border-white/25 bg-[#161933]/55 p-6 text-white backdrop-blur-md max-[560px]:inset-x-4 max-[560px]:bottom-4 max-[560px]:p-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C8CF8]/30 px-3 py-1 text-[11px] font-bold tracking-[0.06em] text-[#EEF0FF] uppercase">
              <Sparkles size={12} /> {isSignup ? 'One connected campus' : 'Your classes, in sync'}
            </span>
            <h2 className="mt-3 mb-1.5 [font-family:'Manrope',sans-serif] text-[clamp(24px,2.5vw,32px)] leading-[1.12] font-extrabold tracking-[-0.03em]">
              {isSignup ? 'Every role, one calm workspace.' : 'Pick up right where you left off.'}
            </h2>
            <p className="m-0 max-w-[42ch] text-sm leading-[1.55] text-[#EEF0FF]/85">
              Classes, attendance, AI study help, and parent updates unified in one twilight-clean experience.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
