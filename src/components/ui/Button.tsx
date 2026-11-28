import type { ButtonHTMLAttributes } from 'react'

import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'outline' | 'danger' | 'dangerFilled' | 'text' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: 'sm' | 'md' | 'lg'
  block?: boolean
}

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-white shadow-sm shadow-brand/25 hover:bg-brand-dark active:scale-[0.98]',
  outline: 'border border-line bg-page text-ink shadow-card hover:border-ink/20 hover:bg-canvas active:scale-[0.98]',
  danger: 'border border-danger/25 bg-page text-danger hover:bg-danger-tint active:scale-[0.98]',
  dangerFilled: 'bg-danger text-white shadow-sm shadow-danger/25 hover:bg-brand active:scale-[0.98]',
  text: 'text-brand hover:bg-brand-tint',
  ghost: 'text-muted hover:bg-panel hover:text-ink',
}

const sizes = {
  sm: 'h-8 px-3 text-[13px]',
  md: 'h-9 px-4',
  lg: 'h-11 px-5',
}

export function Button({ variant = 'outline', size = 'md', block, className, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-2 rounded-full type-label whitespace-nowrap transition-all duration-150 disabled:pointer-events-none disabled:opacity-45',
        sizes[size],
        block && 'w-full',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
  tone?: 'neutral' | 'danger'
}

export function IconButton({ label, tone = 'neutral', className, children, type = 'button', ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors',
        tone === 'danger' ? 'text-muted hover:bg-danger-tint hover:text-danger' : 'text-muted hover:bg-panel hover:text-ink',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
