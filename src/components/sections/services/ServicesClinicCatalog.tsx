import { Link } from 'react-router-dom'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ButtonLink } from '@/components/ui/Button'
import { ServiceProfileLink } from '@/components/sections/services/ServiceDetailPanel'
import { clinics, getServicesByClinic } from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'

export function ServicesClinicCatalog() {
  const { t, nt, path, servicePath } = useI18n()

  return (
    <Section tone="default" id="clinics" className="scroll-mt-28">
      <SectionLabel
        label={t('pages.services.nav.clinics')}
        title={t('pages.locations.catalog.title')}
        description={t('pages.locations.catalog.description')}
      />

      <div className="mt-14 space-y-16">
        {clinics.map((clinic, index) => {
          const clinicServices = getServicesByClinic(clinic.id)

          return (
            <article
              key={clinic.id}
              className="grid gap-10 border-t border-parchment-200 pt-16 first:border-t-0 first:pt-0 lg:grid-cols-[0.35fr_1fr] lg:gap-16"
            >
              <header>
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                  {t('pages.locations.clinicOf', { n: String(index + 1) })}
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-heritage-900 sm:text-3xl">
                  {nt(clinic.role)}
                </h3>
                <p className="mt-2 font-mono text-sm text-heritage-700">
                  {clinic.address.street}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-clinical-600">
                  {nt(clinic.description)}
                </p>
                {clinic.directions && (
                  <p className="mt-4 border-l-2 border-heritage-400 pl-4 text-sm leading-relaxed text-clinical-600">
                    {nt(clinic.directions)}
                  </p>
                )}
                <ButtonLink
                  to={`${path('appointment')}?clinic=${clinic.id}`}
                  variant="outline"
                  size="sm"
                  className="mt-6"
                >
                  {t('pages.services.booking.bookClinic')}
                </ButtonLink>
              </header>

              <div className="border border-parchment-200 bg-parchment-50">
                {clinicServices.map((service) => (
                  <div
                    key={service.id}
                    id={service.slug}
                    className="scroll-mt-28 border-b border-parchment-200 px-6 py-5 last:border-b-0"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h4 className="text-base font-semibold text-heritage-900">
                          <Link
                            to={servicePath(service.slug)}
                            className="hover:text-heritage-700"
                          >
                            {nt(service.name)}
                          </Link>
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-clinical-600">
                          {nt(service.summary)}
                        </p>
                        {service.procedures && service.procedures.length > 0 && (
                          <ul className="mt-3 space-y-1">
                            {service.procedures.map((proc) => (
                              <li
                                key={proc.name.en}
                                className="text-sm text-clinical-700 before:mr-2 before:text-heritage-600 before:content-['—']"
                              >
                                {nt(proc.name)}
                              </li>
                            ))}
                          </ul>
                        )}
                        <ServiceProfileLink service={service} className="mt-3 inline-flex" />
                      </div>
                      <div className="shrink-0 text-left sm:text-right">
                        <p className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                          {service.appointmentRequired
                            ? t('pages.services.booking.required')
                            : t('pages.services.booking.walkIn')}
                        </p>
                        <Link
                          to={`${path('appointment')}?clinic=${clinic.id}&service=${service.slug}`}
                          className="mt-2 inline-flex text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
                        >
                          {t('pages.services.booking.request')}
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
