import { cn } from '@/lib/cn'

const palette = [
  'bg-brand-tint text-brand',
  'bg-amber-tint text-amber',
  'bg-success-tint text-success',
  'bg-info-tint text-info',
  'bg-gold/50 text-gold-ink',
]

const toneFor = (name: string) => {
  let hash = 0
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  return palette[hash % palette.length]
}

interface InitialAvatarProps {
  name: string
  size?: number
  square?: boolean
}

export function InitialAvatar({ name, size = 40, square }: InitialAvatarProps) {
  const initials = name
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center font-bold select-none',
        square ? 'rounded-xl' : 'rounded-full',
        toneFor(name),
      )}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
      aria-hidden
    >
      {initials || '?'}
    </span>
  )
}

export function BusinessIcon({ size = 56 }: { size?: number }) {
  return <img src="/logos/teamify-app-icon.svg" alt="" width={size} height={size} className="rounded-2xl" />
}
