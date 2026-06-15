import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type BadgeProps = {
  children: ReactNode
  className?: string
  tone?: 'heritage' | 'clinical' | 'neutral' | 'inverted'
}

const tones = {
  heritage: 'bg-parchment-100 text-heritage-800 ring-1 ring-inset ring-parchment-200',
  clinical: 'bg-clinical-100 text-clinical-700 ring-1 ring-inset ring-clinical-200',
  neutral: 'bg-parchment-100 text-clinical-700 ring-1 ring-inset ring-parchment-200',
  inverted: 'bg-white/10 text-parchment-50 ring-1 ring-inset ring-white/20',
}

export function Badge({ children, className, tone = 'heritage' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wide',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
