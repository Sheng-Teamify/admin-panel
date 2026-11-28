import type { ReactNode } from 'react'
import { Inbox } from 'lucide-react'

import { cn } from '@/lib/cn'

import { EmptyState } from './EmptyState'

export interface Column<T> {
  header: string
  flex?: number
  render: (item: T) => ReactNode
}

interface DataTableProps<T> {
  columns: Column<T>[]
  items: T[]
  getKey: (item: T) => string
  onRowClick?: (item: T) => void
  selectedKey?: string | null
  emptyText?: string
  minWidth?: number
  bare?: boolean
}

export function DataTable<T>({
  columns,
  items,
  getKey,
  onRowClick,
  selectedKey,
  emptyText = 'Nothing to show',
  minWidth = 620,
  bare,
}: DataTableProps<T>) {
  const template = columns.map((c) => `minmax(0, ${c.flex ?? 1}fr)`).join(' ')

  return (
    <div className={cn('overflow-hidden', !bare && 'rounded-2xl border border-line/70 bg-page shadow-card')}>
      <div className="overflow-x-auto">
        <div style={{ minWidth }}>
          <div
            className="grid gap-4 border-b border-line/70 bg-canvas/70 px-5 py-3"
            style={{ gridTemplateColumns: template }}
          >
            {columns.map((c) => (
              <span key={c.header} className="type-overline text-[11px]">
                {c.header}
              </span>
            ))}
          </div>

          {items.length === 0 ? (
            <EmptyState icon={Inbox} text={emptyText} />
          ) : (
            items.map((item) => {
              const key = getKey(item)
              const clickable = Boolean(onRowClick)
              const selected = key === selectedKey
              return (
                <div
                  key={key}
                  role={clickable ? 'button' : undefined}
                  tabIndex={clickable ? 0 : undefined}
                  aria-pressed={clickable ? selected : undefined}
                  onClick={clickable ? () => onRowClick?.(item) : undefined}
                  onKeyDown={
                    clickable
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            onRowClick?.(item)
                          }
                        }
                      : undefined
                  }
                  className={cn(
                    'relative grid min-h-15 items-center gap-4 border-b border-line/50 px-5 py-3 transition-colors last:border-b-0',
                    clickable && 'cursor-pointer hover:bg-canvas focus-visible:bg-canvas focus-visible:outline-none',
                    selected &&
                      'bg-brand-tint/50 before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-r-full before:bg-brand hover:bg-brand-tint/60',
                  )}
                  style={{ gridTemplateColumns: template }}
                >
                  {columns.map((c) => (
                    <div key={c.header} className="min-w-0">
                      {c.render(item)}
                    </div>
                  ))}
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

export function CellText({ children, strong, muted }: { children: ReactNode; strong?: boolean; muted?: boolean }) {
  return (
    <span className={cn('block truncate', strong ? 'type-label' : 'type-small', muted && 'text-muted')}>{children}</span>
  )
}

interface CellIdentityProps {
  avatar: ReactNode
  title: string
  subtitle?: string
}

export function CellIdentity({ avatar, title, subtitle }: CellIdentityProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      {avatar}
      <div className="min-w-0">
        <p className="truncate type-label">{title}</p>
        {subtitle && <p className="truncate type-caption">{subtitle}</p>}
      </div>
    </div>
  )
}
