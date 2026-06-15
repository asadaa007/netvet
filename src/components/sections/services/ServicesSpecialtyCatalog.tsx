import { Link } from 'react-router-dom'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ServiceProfileLink } from '@/components/sections/services/ServiceDetailPanel'
import {
  services as netvetServices,
  getClinicById,
  type ServiceCategory,
} from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'

const categoryOrder: ServiceCategory[] = [
  'diagnostics',
  'surgery',
  'oncology',
  'orthopedics',
  'ophthalmology',
  'dentistry',
  'general',
  'grooming',
  'retail',
]

function clinicLabel(clinicIds: string[]): string {
  return clinicIds
    .map((id) => getClinicById(id)?.address.street ?? id)
    .join(' · ')
}

export function ServicesSpecialtyCatalog() {
  const { t, nt, path, servicePath } = useI18n()

  return (
    <Section tone="heritage" id="specialty" className="scroll-mt-28">
      <SectionLabel
        label={t('pages.services.nav.specialty')}
        title={t('pages.services.masthead.title')}
        description={t('pages.services.masthead.description')}
      />

      <div className="ds-section-body-lg space-y-20">
        {categoryOrder.map((category) => {
          const items = netvetServices.filter((s) => s.category === category)
          if (items.length === 0) return null

          return (
            <section key={category} id={`specialty-${category}`} className="scroll-mt-28">
              <header className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-wider text-heritage-600">
                  {t(`pages.serviceDetail.categories.${category}`)}
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-heritage-900 sm:text-3xl">
                  {t(`pages.serviceDetail.categories.${category}`)}
                </h3>
              </header>

              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {items.map((service) => (
                  <article
                    key={service.id}
                    className="ds-panel p-6 sm:p-8"
                  >
                    <h4 className="text-lg font-semibold text-heritage-900">
                      <Link
                        to={servicePath(service.slug)}
                        className="hover:text-heritage-700"
                      >
                        {nt(service.name)}
                      </Link>
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-clinical-600">
                      {nt(service.description ?? service.summary)}
                    </p>
                    <dl className="mt-5 space-y-2 border-t border-parchment-200 pt-5 text-sm">
                      <div className="flex gap-4">
                        <dt className="w-20 shrink-0 font-mono text-xs uppercase text-clinical-400">
                          {t('pages.serviceDetail.sections.clinics')}
                        </dt>
                        <dd className="text-clinical-700">
                          {clinicLabel(service.clinicIds)}
                        </dd>
                      </div>
                      <div className="flex gap-4">
                        <dt className="w-20 shrink-0 font-mono text-xs uppercase text-clinical-400">
                          {t('common.hours')}
                        </dt>
                        <dd className="text-clinical-700">
                          {service.appointmentRequired
                            ? t('pages.services.booking.required')
                            : t('pages.services.booking.recommended')}
                        </dd>
                      </div>
                    </dl>
                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <Link
                        to={`${path('appointment')}?service=${service.slug}`}
                        className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
                      >
                        {t('pages.services.booking.requestService')}
                      </Link>
                      <ServiceProfileLink service={service} />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </Section>
  )
}
