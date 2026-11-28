import type { ReactNode } from 'react'

interface ListRowProps {
  leading?: ReactNode
  children: ReactNode
  actions?: ReactNode
}

export function ListRow({ leading, children, actions }: ListRowProps) {
  return (
    <div className="group -mx-2 flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-canvas">
      {leading}
      <div className="min-w-0 flex-1 truncate type-body">{children}</div>
      {actions && (
        <div className="flex items-center gap-0.5 opacity-70 transition-opacity group-hover:opacity-100">{actions}</div>
      )}
    </div>
  )
}
