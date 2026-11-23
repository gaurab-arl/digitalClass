import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'
import { buttonClass } from './styles'

type DemoModalProps = {
  onClose: () => void
}

// Rendered only while open, so the Escape listener lives exactly as long as the modal.
function DemoModal({ onClose }: DemoModalProps) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-40 grid place-items-center overflow-y-auto bg-[rgba(28,24,68,.38)] p-4 sm:p-5" role="presentation" onClick={onClose}>
      <div
        className="relative my-auto max-h-[calc(100vh-32px)] w-full max-w-[520px] overflow-y-auto rounded-3xl bg-white p-5 shadow-[0_24px_60px_rgba(28,24,68,.2)] sm:max-h-[calc(100vh-40px)] sm:p-7"
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-title"
        onClick={event => event.stopPropagation()}
      >
        <button
          className="absolute top-3 right-3 grid size-9 place-items-center rounded-[10px] border-0 bg-[#f4f2ff] text-xl text-[#1b1744]"
          type="button"
          aria-label="Close demo"
          onClick={onClose}
        >
          ×
        </button>
        <span className="inline-flex items-center gap-2 text-sm font-bold text-[#5b54d8]"><Play size={14} /> Watch Demo</span>
        <h2 id="demo-title" className="my-2 text-[clamp(27px,7vw,32px)] leading-[1.1] font-extrabold tracking-[-.04em]">A classroom that stays in one place.</h2>
        <p className="text-[#6d6890] leading-[1.6]">DigitalClass is the workspace for the school day: what you are learning, what is due, and the help to get unstuck.</p>
        <ol className="mb-[18px] list-decimal pl-[18px] text-[#3e3a5e]">
          <li className="my-2">Open a class and see assignments, tests and resources together.</li>
          <li className="my-2">Ask the AI study assistant for help that stays tied to that class.</li>
          <li className="my-2">Track progress so the next step is obvious for students and teachers.</li>
        </ol>
        <Link className={buttonClass} to="/signup" onClick={onClose}>Start Learning <ArrowRight size={15} /></Link>
      </div>
    </div>
  )
}

export default DemoModal
