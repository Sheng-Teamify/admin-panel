import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

interface FilterChipsProps<T extends string> {
  options: readonly T[]
  selected: T
  onSelect: (value: T) => void
  labelOf: (value: T) => string
  countOf?: (value: T) => number
}

export function FilterChips<T extends string>({ options, selected, onSelect, labelOf, countOf }: FilterChipsProps<T>) {
  return (
    <div className="inline-flex w-fit flex-wrap gap-1 self-start rounded-full border border-line bg-page p-1 shadow-card" role="tablist">
      {options.map((option) => {
        const active = option === selected
        let badge: ReactNode = null
        if (countOf) {
          badge = (
            <span
              className={cn(
                'min-w-5 rounded-full px-1.5 text-center text-[11px] leading-5 font-bold',
                active ? 'bg-white/20 text-white' : 'bg-panel text-muted',
              )}
            >
              {countOf(option)}
            </span>
          )
        }
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(option)}
            className={cn(
              'inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 type-label transition-all duration-200',
              active ? 'bg-brand text-white shadow-sm shadow-brand/25' : 'text-muted hover:bg-canvas hover:text-ink',
            )}
          >
            {labelOf(option)}
            {badge}
          </button>
        )
      })}
    </div>
  )
}
