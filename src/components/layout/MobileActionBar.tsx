import { Link } from 'react-router-dom'
import { siteConfig } from '@/config/site'
import { useI18n } from '@/i18n/useI18n'

export function MobileActionBar() {
  const { t, path } = useI18n()

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-parchment-200 bg-parchment-50/95 backdrop-blur lg:hidden">
      <nav
        aria-label={t('layout.mobileBar.quickActions')}
        className="mx-auto grid max-w-md grid-cols-3 gap-1 px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-xs font-semibold"
      >
        <a
          href={siteConfig.phoneHref}
          className="flex flex-col items-center justify-center gap-1 py-2 text-clinical-700"
        >
          {t('layout.mobileBar.call')}
        </a>
        <Link
          to={path('appointment')}
          className="flex flex-col items-center justify-center gap-1 bg-heritage-700 py-2 text-parchment-50"
        >
          {t('layout.mobileBar.appointment')}
        </Link>
        <a
          href={siteConfig.mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2 text-clinical-700"
        >
          {t('layout.mobileBar.map')}
        </a>
      </nav>
    </div>
  )
}
