import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  subtitle: string
  actions?: ReactNode
}

export default function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <header className="dc-hero-banner">
      <div className="dc-hero-banner-copy">
        <span className="dc-hero-banner-eyebrow">Administration · Campus Console</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {actions && <div className="dc-hero-banner-actions">{actions}</div>}
    </header>
  )
}
