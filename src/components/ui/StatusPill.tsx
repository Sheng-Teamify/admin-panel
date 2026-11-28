import { cn } from '@/lib/cn'

export type PillTone = 'neutral' | 'brand' | 'success' | 'gold' | 'danger' | 'info' | 'amber'

const tones: Record<PillTone, { pill: string; dot: string }> = {
  neutral: { pill: 'bg-panel text-muted', dot: 'bg-muted' },
  brand: { pill: 'bg-brand-tint text-brand', dot: 'bg-brand' },
  success: { pill: 'bg-success-tint text-success', dot: 'bg-success' },
  gold: { pill: 'bg-gold text-gold-ink', dot: 'bg-gold-ink' },
  danger: { pill: 'bg-danger-tint text-danger', dot: 'bg-danger' },
  info: { pill: 'bg-info-tint text-info', dot: 'bg-info' },
  amber: { pill: 'bg-amber-tint text-amber', dot: 'bg-amber' },
}

interface StatusPillProps {
  label: string
  tone?: PillTone
  dot?: boolean
}

export function StatusPill({ label, tone = 'neutral', dot = true }: StatusPillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs leading-5 font-semibold whitespace-nowrap',
        tones[tone].pill,
      )}
    >
      {dot && <span className={cn('size-1.5 rounded-full', tones[tone].dot)} />}
      {label}
    </span>
  )
}

export function AccountStatusPill({ suspended }: { suspended: boolean }) {
  return suspended ? <StatusPill label="Suspended" tone="danger" /> : <StatusPill label="Active" tone="success" />
}
