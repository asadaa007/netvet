import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionLabelProps = {
  label: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  invert?: boolean
  className?: string
}

export function SectionLabel({
  label,
  title,
  description,
  align = 'left',
  invert = false,
  className,
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <p
        className={cn(
          'font-mono text-xs font-medium uppercase tracking-[0.14em]',
          invert ? 'text-parchment-300' : 'text-heritage-600',
        )}
      >
        {label}
      </p>
      <h2
        className={cn(
          'mt-4 text-3xl font-semibold leading-[1.12] sm:text-4xl lg:text-[2.5rem]',
          invert ? 'text-parchment-50' : 'text-heritage-900',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-lg leading-relaxed',
            invert ? 'text-parchment-200/90' : 'text-clinical-600',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
