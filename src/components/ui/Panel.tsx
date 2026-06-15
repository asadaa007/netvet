import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type PanelTone = 'muted' | 'white' | 'cell'

type PanelProps = {
  as?: ElementType
  children: ReactNode
  className?: string
  /** padded: p-6 sm:p-8 (default). cell: compact p-5 sm:p-6. flush: border only */
  padding?: 'padded' | 'cell' | 'flush'
  tone?: PanelTone
}

const toneClass: Record<PanelTone, string> = {
  muted: 'ds-panel',
  white: 'ds-panel-white',
  cell: 'ds-panel-cell',
}

/**
 * Editorial panel — square corners, parchment border, consistent padding.
 * Prefer over ad-hoc border/bg/p-* combinations.
 */
export function Panel({
  as: Tag = 'div',
  children,
  className,
  padding = 'padded',
  tone = 'muted',
}: PanelProps) {
  return (
    <Tag
      className={cn(
        tone === 'cell' ? 'ds-panel-cell' : toneClass[tone],
        padding === 'padded' && tone !== 'cell' && 'p-6 sm:p-8',
        padding === 'cell' && tone !== 'cell' && 'p-5 sm:p-6',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

type ListPanelProps = {
  children: ReactNode
  className?: string
  as?: ElementType
}

/** Bordered list container with divide-y rows */
export function ListPanel({ children, className, as: Tag = 'div' }: ListPanelProps) {
  return <Tag className={cn('ds-list', className)}>{children}</Tag>
}

type ListRowProps = {
  children: ReactNode
  className?: string
  as?: ElementType
}

export function ListRow({ children, className, as: Tag = 'div' }: ListRowProps) {
  return <Tag className={cn('ds-list-row', className)}>{children}</Tag>
}
