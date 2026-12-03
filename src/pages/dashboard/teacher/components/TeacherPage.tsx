import type { ReactNode } from 'react'

export function TeacherPage({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: ReactNode }) {
  return (
    <div className="page-stack teacher-workspace">
      <header className="dc-hero-banner">
        <div className="dc-hero-banner-copy">
          <span className="dc-hero-banner-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </header>
      {children}
    </div>
  )
}

export function TeacherTable({ headers, children }: { headers: string[]; children: ReactNode }) {
  return (
    <div className="role-board teacher-table-wrap">
      <table className="role-table">
        <thead>
          <tr>{headers.map(header => <th key={header}>{header}</th>)}</tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}
