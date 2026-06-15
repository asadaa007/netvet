import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { siteConfig } from '@/config/site'
import { siteImages } from '@/config/images'
import { useI18n } from '@/i18n/useI18n'

type LogoProps = {
  className?: string
  invert?: boolean
}

export function Logo({ className, invert = false }: LogoProps) {
  const { path, t } = useI18n()

  return (
    <Link
      to={path('home')}
      aria-label={`${siteConfig.name} — ${t('common.home')}`}
      className={cn('group inline-flex items-center gap-3 leading-none', className)}
    >
      <img
        src={siteImages.logo}
        alt=""
        width={44}
        height={44}
        className="h-11 w-11 shrink-0 object-contain"
        aria-hidden="true"
      />
      <span className="flex flex-col">
        <span
          className={cn(
            'font-display text-xl font-semibold tracking-tight',
            invert ? 'text-parchment-50' : 'text-heritage-900',
          )}
        >
          Net Vet
        </span>
        <span
          className={cn(
            'mt-0.5 font-mono text-[0.6rem] font-medium uppercase tracking-[0.18em]',
            invert ? 'text-parchment-300' : 'text-heritage-600',
          )}
        >
          Kft. · Debrecen
        </span>
      </span>
    </Link>
  )
}
