import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

import { cn } from '@/lib/cn'

export type CardTone = 'brand' | 'success' | 'info' | 'amber' | 'gold' | 'danger'

const iconTones: Record<CardTone, string> = {
  brand: 'bg-brand-tint text-brand',
  success: 'bg-success-tint text-success',
  info: 'bg-info-tint text-info',
  amber: 'bg-amber-tint text-amber',
  gold: 'bg-gold/40 text-gold-ink',
  danger: 'bg-danger-tint text-danger',
}

export function Surface({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('rounded-2xl border border-line/70 bg-page shadow-card', className)}>{children}</div>
}

export function IconTile({ icon: Icon, tone = 'brand', size = 40 }: { icon: LucideIcon; tone?: CardTone; size?: number }) {
  return (
    <span
      className={cn('inline-flex shrink-0 items-center justify-center rounded-xl', iconTones[tone])}
      style={{ width: size, height: size }}
    >
      <Icon size={Math.round(size * 0.5)} strokeWidth={2.2} />
    </span>
  )
}

interface StatCardProps {
  label: string
  value: string | number
  icon: LucideIcon
  tone?: CardTone
  hint?: string
}

export function StatCard({ label, value, icon, tone = 'brand', hint }: StatCardProps) {
  return (
    <Surface className="group p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-raised">
      <div className="flex items-start justify-between gap-3">
        <p className="type-label text-muted">{label}</p>
        <IconTile icon={icon} tone={tone} size={36} />
      </div>
      <p className="mt-3 type-stat tracking-tight">{value}</p>
      {hint && <p className="mt-1 type-caption">{hint}</p>}
    </Surface>
  )
}

interface SectionCardProps {
  title: string
  description?: string
  icon?: LucideIcon
  tone?: CardTone
  action?: ReactNode
  children: ReactNode
  className?: string
}

export function SectionCard({ title, description, icon, tone, action, children, className }: SectionCardProps) {
  return (
    <Surface className={cn('flex flex-col p-5', className)}>
      <header className="mb-4 flex items-center gap-3">
        {icon && <IconTile icon={icon} tone={tone} size={36} />}
        <div className="min-w-0 flex-1">
          <h2 className="type-heading">{title}</h2>
          {description && <p className="mt-0.5 type-caption">{description}</p>}
        </div>
        {action}
      </header>
      {children}
    </Surface>
  )
}
