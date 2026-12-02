interface FilterOption {
  label: string
  value: string
}

interface StudentSearchFilterProps {
  query: string
  onQueryChange: (value: string) => void
  placeholder?: string
  filterValue?: string
  onFilterChange?: (value: string) => void
  filterOptions?: FilterOption[]
  filterLabel?: string
}

export default function StudentSearchFilter({
  query,
  onQueryChange,
  placeholder = 'Search…',
  filterValue,
  onFilterChange,
  filterOptions,
  filterLabel = 'Filter',
}: StudentSearchFilterProps) {
  return (
    <div className="student-toolbar">
      <input
        type="search"
        value={query}
        onChange={e => onQueryChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {filterOptions && onFilterChange && (
        <select
          value={filterValue}
          onChange={e => onFilterChange(e.target.value)}
          aria-label={filterLabel}
        >
          {filterOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      )}
    </div>
  )
}
