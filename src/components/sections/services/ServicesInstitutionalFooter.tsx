import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { organization } from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'

const pointKeys = ['institute', 'accountability', 'diagnostics'] as const

export function ServicesInstitutionalFooter() {
  const { t, path } = useI18n()

  return (
    <Section tone="heritage">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-heritage-600">
            {t('pages.services.footer.label')}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-heritage-900 sm:text-4xl">
            {t('pages.services.footer.title')}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-clinical-600">
            {t('pages.services.footer.description')}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to={path('appointment')} size="lg">
              {t('common.requestAppointment')}
            </ButtonLink>
            <ButtonLink to={path('contact')} variant="outline" size="lg">
              {t('pages.services.footer.contactOptions')}
            </ButtonLink>
          </div>
        </div>

        <dl className="space-y-0 border border-parchment-200 bg-parchment-50">
          {pointKeys.map((key) => (
            <div
              key={key}
              className="border-b border-parchment-200 px-6 py-5 last:border-b-0"
            >
              <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t(`pages.services.footer.points.${key}.label`)}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-clinical-700">
                {t(`pages.services.footer.points.${key}.detail`, {
                  years: String(organization.yearsOfService),
                })}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
