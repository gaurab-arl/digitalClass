import type { ReactNode } from 'react'

interface StudentSectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle: string
  actions?: ReactNode
}

export default function StudentSectionHeader({
  eyebrow = 'STUDENT WORKSPACE · SEMESTER VI',
  title,
  subtitle,
  actions,
}: StudentSectionHeaderProps) {
  return (
    <header className="dc-hero-banner">
      <div className="dc-hero-banner-copy">
        <span className="dc-hero-banner-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {actions && <div className="dc-hero-banner-actions">{actions}</div>}
    </header>
  )
}
