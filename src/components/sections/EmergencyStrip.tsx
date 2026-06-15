import { siteConfig } from '@/config/site'
import { useI18n } from '@/i18n/useI18n'

export function EmergencyStrip() {
  const { t } = useI18n()

  return (
    <div
      className="border-l-4 border-signal-red bg-parchment-100 px-6 py-5 sm:px-8"
      role="alert"
    >
      <p className="font-mono text-xs font-medium uppercase tracking-wider text-signal-red">
        {t('sections.emergency.stripTitle')}
      </p>
      <p className="mt-2 text-sm text-clinical-700">
        {t('sections.emergency.stripBody')}
      </p>
      <a
        href={siteConfig.emergencyPhoneHref}
        className="mt-3 inline-block text-lg font-semibold text-signal-red hover:text-heritage-800"
      >
        {siteConfig.emergencyPhone}
      </a>
    </div>
  )
}
