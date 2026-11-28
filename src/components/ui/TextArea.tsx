import { useId, type TextareaHTMLAttributes } from 'react'

import { cn } from '@/lib/cn'

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
}

export function TextArea({ label, className, id, rows = 7, ...props }: TextAreaProps) {
  const fallbackId = useId()
  const inputId = id ?? fallbackId
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={inputId} className="type-label">
        {label}
      </label>
      <textarea
        id={inputId}
        rows={rows}
        className="resize-y rounded-xl border border-line bg-page px-3.5 py-3 type-body transition-all outline-none placeholder:text-muted/70 hover:border-ink/25 focus:border-brand focus:ring-4 focus:ring-brand/10 focus-visible:outline-none"
        {...props}
      />
    </div>
  )
}
