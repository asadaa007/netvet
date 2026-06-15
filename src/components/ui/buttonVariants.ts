import { cn } from '@/lib/utils'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'accent'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 whitespace-nowrap'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-heritage-700 text-parchment-50 hover:bg-heritage-800 border border-heritage-800',
  accent:
    'bg-signal-red text-white hover:bg-heritage-800 border border-signal-red',
  secondary:
    'bg-parchment-100 text-heritage-800 hover:bg-parchment-200 border border-parchment-200',
  outline:
    'border border-heritage-700 text-heritage-700 hover:bg-heritage-50 bg-transparent',
  ghost: 'text-clinical-700 hover:bg-parchment-100',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-12 px-8 text-base',
}

/** Shared class composition for all button-like elements. */
export function buttonVariants({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
} = {}): string {
  return cn(base, variants[variant], sizes[size], className)
}
