interface PaginationProps {
  page: number
  totalPages: number
  totalItems: number
  onPageChange: (nextPage: number) => void
}

export default function Pagination({ page, totalPages, totalItems, onPageChange }: PaginationProps) {
  if (totalItems === 0) return null
  return (
    <div className="admin-pagination">
      <span>
        Page {page} of {Math.max(1, totalPages)} ({totalItems} records)
      </span>
      <div className="admin-pagination-actions">
        <button
          type="button"
          className="plain-button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </button>
        <button
          type="button"
          className="plain-button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}
