interface StudentEmptyStateProps {
  title: string
  description: string
}

export default function StudentEmptyState({ title, description }: StudentEmptyStateProps) {
  return (
    <div className="student-empty-state">
      <strong>{title}</strong>
      <p>{description}</p>
    </div>
  )
}
