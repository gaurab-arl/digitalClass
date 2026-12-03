import type { ReactNode } from 'react'
import { Sparkles } from 'lucide-react'
import type { ChildProfile } from '../types/parent.types'

interface ParentPageHeaderProps {
  title: string
  subtitle: string
  childrenList: ChildProfile[]
  selectedChildId: string
  onSelectChild: (studentId: string) => void
  actions?: ReactNode
}

export default function ParentPageHeader({
  title,
  subtitle,
  childrenList,
  selectedChildId,
  onSelectChild,
  actions,
}: ParentPageHeaderProps) {
  return (
    <header className="dc-hero-banner">
      <div className="dc-hero-banner-copy">
        <span className="dc-hero-banner-eyebrow">
          <Sparkles size={13} /> Guardian Portal · Fall Semester 2026
        </span>
        <h1 className="p-title">{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="dc-hero-banner-actions">
        <div className="p-child-switcher" role="group" aria-label="Select student">
          {childrenList.map(child => {
            const active = child.studentId === selectedChildId
            return (
              <button
                key={child.studentId}
                type="button"
                className={`p-child-pill ${active ? 'p-child-pill-active' : ''}`}
                onClick={() => onSelectChild(child.studentId)}
                aria-pressed={active}
              >
                <span className="p-child-avatar">{child.fullName.charAt(0)}</span>
                <span className="p-child-meta">
                  <strong>{child.fullName}</strong>
                  <small>{child.program} · {child.semester}</small>
                </span>
              </button>
            )
          })}
        </div>
        {actions}
      </div>
    </header>
  )
}
