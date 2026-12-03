import type { ReactNode } from 'react'

export function HodPage({ eyebrow, title, description, children, action }: { eyebrow: string; title: string; description: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="page-stack hod-workspace">
      <header className="dc-hero-banner">
        <div className="dc-hero-banner-copy">
          <span className="dc-hero-banner-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {action && <div className="dc-hero-banner-actions">{action}</div>}
      </header>
      {children}
    </div>
  )
}

export function HodTable({ headers, children }: { headers: string[]; children: ReactNode }) {
  return (
    <div className="role-board hod-table-wrap">
      <table className="role-table">
        <thead>
          <tr>{headers.map(header => <th key={header}>{header}</th>)}</tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}
