import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { demoProfileNames, roleOptions } from '../../data/platform'
import type { RoleId } from '../../data/platform'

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
    <main className="grid min-h-screen grid-cols-[1.05fr_.95fr] bg-[#f4f2ff] max-[980px]:grid-cols-1">
      <section className="grid place-items-center px-5 py-8 bg-gradient-to-b from-[#99AFF2] via-[#C3CEF7] to-[#E6E6FA]">
        <div className="w-full max-w-[420px] rounded-[28px] border border-white/[.95] bg-white/[.9] px-7 pt-8 pb-6 text-center shadow-[0_20px_50px_rgba(80,70,160,.08)]">
          <h1 className="mb-[22px] text-[28px] leading-[1.2] font-extrabold tracking-[-.03em]">{isSignup ? 'Create your account' : 'Sign in to continue'}</h1>
          <form className="grid gap-3 text-left" onSubmit={submit}>
            {isSignup && <label className="grid gap-1.5 text-left text-[13px] font-bold text-[#514d70]">Full name<input className="min-h-12 w-full rounded-[14px] border border-[#e4e0f2] bg-[#fbfaff] px-[14px] text-sm font-medium text-[#1b1744] outline-none focus:border-[#8d86f0] focus:bg-white" name="name" required minLength={2} placeholder="Full name" autoComplete="name" /></label>}
            <label className="relative block">
              <Mail className="absolute top-[15px] left-3.5 text-[#9a96b0]" size={16} />
              <span className="sr-only">Email address</span>
              <input className="min-h-12 w-full rounded-[14px] border border-[#e4e0f2] bg-[#fbfaff] px-[14px] pl-[42px] text-sm font-medium text-[#1b1744] outline-none focus:border-[#8d86f0] focus:bg-white" name="email" type="email" required placeholder="Email address" autoComplete="email" />
            </label>
            <label className="relative block">
              <Lock className="absolute top-[15px] left-3.5 text-[#9a96b0]" size={16} />
              <span className="sr-only">Password</span>
              <input className="min-h-12 w-full rounded-[14px] border border-[#e4e0f2] bg-[#fbfaff] px-[14px] pr-12 pl-[42px] text-sm font-medium text-[#1b1744] outline-none focus:border-[#8d86f0] focus:bg-white" name="password" type={showPassword ? 'text' : 'password'} required minLength={8} placeholder="Password" autoComplete={isSignup ? 'new-password' : 'current-password'} />
              <button className="absolute top-2 right-2 grid size-8 place-items-center border-0 bg-transparent text-[#8a86a2]" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </label>
            <label className="grid gap-1.5 text-left text-[13px] font-bold text-[#514d70]">Continue as
              <select className="min-h-12 w-full rounded-[14px] border border-[#e4e0f2] bg-[#fbfaff] px-[14px] text-sm font-medium text-[#1b1744] outline-none focus:border-[#8d86f0] focus:bg-white" aria-label="Workspace role" value={role} onChange={event => setRole(event.target.value as RoleId)}>
                {roleOptions.map(option => <option value={option.id} key={option.id}>{option.label}</option>)}
              </select>
            </label>
            <button className="mt-1 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#241f4a] px-[18px] text-sm font-bold text-white shadow-[0_10px_22px_rgba(36,31,74,.16)] transition hover:-translate-y-px hover:bg-[#322c62]" type="submit">{isSignup ? 'Create account' : 'Sign in'} <ArrowRight size={16} /></button>
          </form>
          <div className="my-4 mb-3 flex items-center gap-3 text-[13px] text-[#9a96b0] before:h-px before:flex-1 before:bg-[#ece9f4] before:content-[''] after:h-px after:flex-1 after:bg-[#ece9f4] after:content-['']">or continue with</div>
          <div className="grid grid-cols-3 gap-2.5">
            <button className="grid h-[46px] place-items-center rounded-[14px] border border-[#ece8f4] bg-white text-[#3c3858] hover:bg-[#f7f5ff]" type="button" aria-label="Continue with Google" onClick={() => setSocialNote('Social sign-in is a preview. Use email to open the demo workspace.')}><GoogleIcon /></button>
            <button className="grid h-[46px] place-items-center rounded-[14px] border border-[#ece8f4] bg-white text-[#3c3858] hover:bg-[#f7f5ff]" type="button" aria-label="Continue with GitHub" onClick={() => setSocialNote('Social sign-in is a preview. Use email to open the demo workspace.')}><GithubIcon /></button>
            <button className="grid h-[46px] place-items-center rounded-[14px] border border-[#ece8f4] bg-white text-[#3c3858] hover:bg-[#f7f5ff]" type="button" aria-label="Continue with Microsoft" onClick={() => setSocialNote('Social sign-in is a preview. Use email to open the demo workspace.')}><MicrosoftIcon /></button>
          </div>
          {socialNote && <p className="mt-2 mb-0 text-xs leading-[1.45] text-[#8d89a4]" role="status">{socialNote}</p>}
          <p className="mt-4 mb-0 text-sm text-[#7a7696]">{isSignup ? 'Already have an account?' : "Don't have an account?"} <Link className="font-bold text-[#4f46e5]" to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Sign in' : 'Sign up'}</Link></p>
          <p className="mt-2 mb-0 text-xs leading-[1.45] text-[#8d89a4]">This opens a sample workspace. Sign-in details stay in this browser.</p>
        </div>
      </section>

      <section className="relative min-h-screen overflow-hidden bg-[#e4e9ff] max-[980px]:min-h-[320px]">
        <img
          className="absolute inset-0 h-full w-full object-cover object-right "
          src="./images/person.png"
          alt="A student looking out at a city through an archway"
        />
        <p className="absolute top-[16%] left-1/2 m-0 -translate-x-1/2 whitespace-nowrap text-[clamp(42px,5vw,64px)] font-bold text-[#2a4d86] [font-family:Caveat,cursive] [text-shadow:0_8px_24px_rgba(255,255,255,.45)] max-[980px]:top-[12%]">{isSignup ? 'Join the class.' : 'Welcome back!'}</p>
      </section>
    </main>
  )
}
