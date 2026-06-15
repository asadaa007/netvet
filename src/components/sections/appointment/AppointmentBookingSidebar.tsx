import { ButtonAnchor } from '@/components/ui/Button'
import { organization } from '@/data/netvet'
import { siteConfig } from '@/config/site'
import { useI18n } from '@/i18n/useI18n'

const stepKeys = ['s1', 's2', 's3', 's4'] as const
const pillarKeys = ['family', 'clinics', 'specialists', 'ct'] as const

export function AppointmentBookingSidebar() {
  const { t } = useI18n()

  return (
    <aside className="space-y-6 lg:sticky lg:top-28">
      <div className="ds-panel p-6 sm:p-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-heritage-600">
          {t('pages.appointment.afterBooking.label')}
        </p>
        <h2 className="mt-3 text-xl font-semibold text-heritage-900">
          {t('pages.appointment.afterBooking.title')}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-clinical-600">
          {t('pages.appointment.afterBooking.description')}
        </p>

        <ol className="mt-6 space-y-0 border border-parchment-200 bg-parchment-50">
          {stepKeys.map((key, index) => (
            <li
              key={key}
              className="grid gap-3 border-b border-parchment-200 px-4 py-5 last:border-b-0 sm:grid-cols-[2.5rem_1fr] sm:px-5"
            >
              <span
                className="font-mono text-sm font-medium text-heritage-600"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-heritage-900">
                  {t(`pages.appointment.afterBooking.steps.${key}.title`)}
                  <span className="sr-only">
                    {' '}
                    —{' '}
                    {t('pages.appointment.afterBooking.stepSr', {
                      current: String(index + 1),
                      total: String(stepKeys.length),
                    })}
                  </span>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-clinical-600">
                  {t(`pages.appointment.afterBooking.steps.${key}.detail`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="ds-panel space-y-5 p-6 sm:p-8">
        <div className="border-l-4 border-signal-red pl-4">
          <h3 className="text-sm font-semibold text-heritage-900">
            {t('pages.appointment.pathways.items.emergency.label')}
          </h3>
          <p className="mt-1 text-sm text-clinical-600">
            {t('pages.appointment.pathways.items.emergency.action')}
          </p>
          <ButtonAnchor
            href={siteConfig.emergencyPhoneHref}
            size="sm"
            className="mt-4 w-full sm:w-auto"
          >
            {t('common.callOnCall')} — {siteConfig.emergencyPhone}
          </ButtonAnchor>
        </div>

        <div className="border-t border-parchment-200 pt-5">
          <h3 className="text-sm font-semibold text-heritage-900">
            {t('pages.pricing.contact.appointment')}
          </h3>
          <ButtonAnchor
            href={`mailto:${siteConfig.emails.appointments}`}
            variant="outline"
            size="sm"
            className="mt-3 w-full"
          >
            {siteConfig.emails.appointments}
          </ButtonAnchor>
        </div>

        <div className="border-t border-parchment-200 pt-5">
          <h3 className="text-sm font-semibold text-heritage-900">
            {t('pages.pricing.contact.specialty')}
          </h3>
          <ButtonAnchor
            href={`mailto:${siteConfig.emails.specialty}`}
            variant="outline"
            size="sm"
            className="mt-3 w-full"
          >
            {siteConfig.emails.specialty}
          </ButtonAnchor>
        </div>
      </div>

      <div className="ds-panel border-heritage-200 bg-parchment-50 p-6 sm:p-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-heritage-600">
          {t('pages.appointment.trust.label')}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-clinical-600">
          {t('pages.appointment.trust.description')}
        </p>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {pillarKeys.map((key) => (
            <div key={key}>
              <dt className="font-display text-lg font-semibold text-heritage-800">
                {t(`pages.appointment.trust.pillars.${key}.stat`, {
                  years: String(organization.yearsOfService),
                })}
              </dt>
              <dd className="mt-1 font-mono text-[0.65rem] uppercase tracking-wider text-clinical-500">
                {t(`pages.appointment.trust.pillars.${key}.label`)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </aside>
  )
}
