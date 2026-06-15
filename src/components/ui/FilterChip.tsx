import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type FilterChipProps = {
  active: boolean
  children: ReactNode
  className?: string
} & ButtonHTMLAttributes<HTMLButtonElement>

/** Category / filter toggle — gallery, news, and catalog filters */
export function FilterChip({
  active,
  children,
  className,
  type = 'button',
  ...props
}: FilterChipProps) {
  return (
    <button
      type={type}
      className={cn(
        'ds-filter-chip',
        active ? 'ds-filter-chip-active' : 'ds-filter-chip-inactive',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
