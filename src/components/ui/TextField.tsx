import { useId, type InputHTMLAttributes } from 'react'
import type { LucideIcon } from 'lucide-react'

import { cn } from '@/lib/cn'

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  icon?: LucideIcon
  error?: string | null
}

export function TextField({ label, icon: Icon, error, className, id, ...props }: TextFieldProps) {
  const fallbackId = useId()
  const inputId = id ?? fallbackId
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={inputId} className="type-label">
        {label}
      </label>
      <div
        className={cn(
          'group flex h-11 items-center gap-2.5 rounded-xl border bg-page px-3.5 transition-all',
          'focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10',
          error ? 'border-danger ring-4 ring-danger/10' : 'border-line hover:border-ink/25',
        )}
      >
        {Icon && <Icon size={18} className="shrink-0 text-muted transition-colors group-focus-within:text-brand" />}
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          className="h-full w-full bg-transparent type-body outline-none placeholder:text-muted/70 focus-visible:outline-none"
          {...props}
        />
      </div>
      {error && <p className="animate-fade-in text-xs font-medium text-danger">{error}</p>}
    </div>
  )
}
