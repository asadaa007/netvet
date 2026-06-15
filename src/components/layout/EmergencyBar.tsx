import { siteConfig } from '@/config/site'
import { Container } from '@/components/ui/Container'
import { useI18n } from '@/i18n/useI18n'

/** On-call line — always visible, never animated. */
export function EmergencyBar() {
  const { t } = useI18n()

  return (
    <div className="border-b border-heritage-800 bg-heritage-900 text-parchment-100">
      <Container className="flex min-h-10 flex-col items-start justify-center gap-2 py-2 text-xs sm:flex-row sm:items-center sm:justify-between sm:py-0 lg:h-10">
        <p className="font-mono tracking-wide text-parchment-300">
          <span className="hidden sm:inline">
            {t('layout.emergencyBar.hoursDesktop')}
          </span>
          <span className="sm:hidden">{t('layout.emergencyBar.hoursMobile')}</span>
        </p>
        <div className="flex w-full flex-wrap items-center gap-x-5 gap-y-1 sm:w-auto">
          <a
            href={`mailto:${siteConfig.emails.appointments}`}
            className="hidden text-parchment-300 transition-colors hover:text-parchment-50 md:inline"
          >
            {siteConfig.emails.appointments}
          </a>
          <a
            href={siteConfig.emergencyPhoneHref}
            className="font-semibold text-parchment-50 transition-colors hover:text-white"
          >
            <span className="text-signal-amber">{t('common.onCallLabel')}</span>{' '}
            {siteConfig.emergencyPhone}
          </a>
        </div>
      </Container>
    </div>
  )
}
