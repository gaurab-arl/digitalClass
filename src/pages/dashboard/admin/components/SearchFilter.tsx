interface FilterOption {
  label: string
  value: string
}

interface SearchFilterProps {
  query: string
  onQueryChange: (value: string) => void
  placeholder?: string
  filterValue?: string
  onFilterChange?: (value: string) => void
  filterOptions?: FilterOption[]
  filterLabel?: string
}

export default function SearchFilter({
  query,
  onQueryChange,
  placeholder = 'Search records…',
  filterValue,
  onFilterChange,
  filterOptions,
  filterLabel = 'Filter',
}: SearchFilterProps) {
  return (
    <div className="admin-toolbar">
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
