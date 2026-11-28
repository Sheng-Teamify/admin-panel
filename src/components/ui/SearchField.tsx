import { Search, X } from 'lucide-react'

interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
}

export function SearchField({ value, onChange, placeholder }: SearchFieldProps) {
  return (
    <div className="flex h-10 w-full max-w-sm items-center gap-2.5 rounded-full border border-line bg-page px-4 shadow-card transition-all focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10">
      <Search size={17} className="shrink-0 text-muted" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-full w-full bg-transparent type-small outline-none placeholder:text-muted/80 focus-visible:outline-none"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange('')}
          className="rounded-full p-0.5 text-muted transition-colors hover:bg-panel hover:text-ink"
        >
          <X size={15} />
        </button>
      )}
    </div>
  )
}
