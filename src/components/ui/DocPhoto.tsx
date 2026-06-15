import { cn } from '@/lib/utils'

type DocPhotoVariant = 'heritage' | 'clinical' | 'portrait'

type DocPhotoProps = {
  variant: DocPhotoVariant
  caption: string
  label?: string
  initials?: string
  /** Recovered Net Vet photography — replaces gradient / initials when set. */
  src?: string
  alt?: string
  aspect?: 'landscape' | 'portrait' | 'square' | 'wide' | 'hero'
  className?: string
}

const variantClass: Record<DocPhotoVariant, string> = {
  heritage: 'doc-photo-heritage',
  clinical: 'doc-photo-clinical',
  portrait: 'doc-photo-portrait',
}

const aspectClass: Record<NonNullable<DocPhotoProps['aspect']>, string> = {
  landscape: 'aspect-[4/3]',
  portrait: 'aspect-[3/4]',
  square: 'aspect-square',
  wide: 'aspect-[21/9]',
  hero: 'aspect-[16/10] min-h-[280px] sm:min-h-[420px] lg:min-h-[520px]',
}

/**
 * Documentary photography frame. Uses real `src` when available; CSS gradient
 * or initials only as fallback when no recovered asset exists.
 */
export function DocPhoto({
  variant,
  caption,
  label,
  initials,
  src,
  alt,
  aspect = 'landscape',
  className,
}: DocPhotoProps) {
  const hasPhoto = Boolean(src)

  return (
    <figure className={cn('group', className)}>
      <div
        className={cn(
          'relative overflow-hidden border border-parchment-200',
          !hasPhoto && variantClass[variant],
          aspectClass[aspect],
        )}
        aria-hidden={!hasPhoto && !initials}
      >
        {hasPhoto ? (
          <img
            src={src}
            alt={alt ?? caption}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <>
            {initials && (
              <span
                className={cn(
                  'absolute inset-0 flex items-center justify-center font-display text-4xl font-semibold sm:text-5xl',
                  variant === 'portrait'
                    ? 'text-heritage-400/60'
                    : 'text-parchment-100/20',
                )}
                aria-hidden="true"
              >
                {initials}
              </span>
            )}
            {variant === 'clinical' && (
              <div
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.08) 0%, transparent 50%)',
                }}
                aria-hidden="true"
              />
            )}
          </>
        )}
      </div>
      {(label || caption) && (
        <figcaption className="mt-3 space-y-1">
          {label && (
            <p className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.14em] text-clinical-400">
              {label}
            </p>
          )}
          <p className="text-sm leading-snug text-clinical-600">{caption}</p>
        </figcaption>
      )}
    </figure>
  )
}
