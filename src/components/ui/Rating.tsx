import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

type RatingProps = {
  value: number
  max?: number
  className?: string
}

/** Accessible star rating display. */
export function Rating({ value, max = 5, className }: RatingProps) {
  return (
    <div
      className={cn('flex items-center gap-0.5', className)}
      role="img"
      aria-label={`Rated ${value} out of ${max} stars`}
    >
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            'h-4 w-4',
            i < value
              ? 'fill-accent-400 text-accent-400'
              : 'fill-ink-200 text-ink-200',
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}
