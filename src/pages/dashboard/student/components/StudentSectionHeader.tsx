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
    <header className="student-section-header">
      <div>
        <span className="page-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      {actions && <div className="student-section-actions">{actions}</div>}
    </header>
  )
}
