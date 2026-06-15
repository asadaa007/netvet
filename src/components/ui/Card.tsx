import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type CardProps = {
  children: ReactNode
  className?: string
  interactive?: boolean
}

/** @deprecated Prefer Panel — kept for legacy imports */
export function Card({ children, className, interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        'ds-panel p-6 sm:p-8',
        interactive &&
          'transition-colors duration-200 hover:border-heritage-300 hover:shadow-soft',
        className,
      )}
    >
      {children}
    </div>
  )
}
