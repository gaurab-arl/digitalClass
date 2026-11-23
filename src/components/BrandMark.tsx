import { Link } from 'react-router-dom'

export default function BrandMark() {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-[-.04em] text-[#1b1744]">
      <span className="grid size-[34px] place-items-center rounded-[11px] bg-[linear-gradient(145deg,#7a78ff,#4f46e5_55%,#3d37c9)] text-white shadow-[0_8px_16px_rgba(79,70,229,.28)]" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="15" height="15">
          <path fill="currentColor" d="M12 1.2 14.8 9.2 22.8 12 14.8 14.8 12 22.8 9.2 14.8 1.2 12 9.2 9.2 12 1.2Z" />
        </svg>
      </span>
      DigitalClass
    </Link>
  )
}
