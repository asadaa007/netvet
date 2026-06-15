import { Link } from 'react-router-dom'
import type { Service } from '@/data/netvet/types'
import {
  getClinicsByService,
  getDoctorsByService,
  getEquipmentByService,
  getDoctorRole,
  getRelatedServices,
} from '@/data/netvet'
import { siteConfig } from '@/config/site'
import { ButtonLink } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { useI18n } from '@/i18n/useI18n'

type ServiceDetailPanelProps = {
  service: Service
}

export function ServiceDetailPanel({ service }: ServiceDetailPanelProps) {
  const { t, nt, path, doctorPath, servicePath, equipmentPath, locale } = useI18n()

  const clinics = getClinicsByService(service.id)
  const doctors = getDoctorsByService(service.id)
  const equipment = getEquipmentByService(service.id)
  const relatedServices = getRelatedServices(service)
  const primaryClinic = clinics[0]

  const appointmentHref = primaryClinic
    ? `${path('appointment')}?service=${service.slug}&clinic=${primaryClinic.id}`
    : `${path('appointment')}?service=${service.slug}`

  const contactChannels = clinics.flatMap((clinic) =>
    clinic.contacts
      .filter((contact) => contact.type !== 'emergency')
      .map((contact) => ({
        key: `${clinic.id}-${contact.type}-${contact.value}`,
        clinicStreet: clinic.address.street,
        label: contact.label,
        value: contact.value,
        href: contact.href,
      })),
  )

  return (
    <Section tone="default">
      <div className="ds-content-detail-stack">
        <section>
          <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
            {t('pages.serviceDetail.sections.overview')}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-clinical-700">{nt(service.summary)}</p>
          <p className="mt-3 font-mono text-xs uppercase tracking-wider text-heritage-600">
            {t(`pages.serviceDetail.categories.${service.category}`)}
          </p>
          <p className="mt-3 text-sm text-clinical-600">
            {service.appointmentRequired
              ? t('pages.services.booking.required')
              : t('pages.services.booking.recommended')}
          </p>
        </section>

        {service.description && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.serviceDetail.sections.description')}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-clinical-700">
              {nt(service.description)}
            </p>
          </section>
        )}

        {service.procedures && service.procedures.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.serviceDetail.sections.procedures')}
            </h2>
            <ul className="mt-4 space-y-2">
              {service.procedures.map((procedure) => (
                <li
                  key={procedure.name.en}
                  className="text-sm text-clinical-700 before:mr-2 before:text-heritage-600 before:content-['—']"
                >
                  {nt(procedure.name)}
                  {procedure.description && (
                    <span className="mt-1 block text-clinical-500">
                      {nt(procedure.description)}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {clinics.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.serviceDetail.sections.clinics')}
            </h2>
            <ul className="mt-4 space-y-3">
              {clinics.map((clinic) => (
                <li key={clinic.id} className="border border-parchment-200 bg-parchment-50 p-4">
                  <Link
                    to={`${path('locations')}#${clinic.id}`}
                    className="font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {clinic.address.street}
                  </Link>
                  <p className="mt-1 text-sm text-clinical-600">{nt(clinic.role)}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {doctors.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.serviceDetail.sections.doctors')}
            </h2>
            <ul className="mt-4 space-y-3">
              {doctors.map((doctor) => (
                <li key={doctor.id} className="border border-parchment-200 bg-white p-4">
                  <Link
                    to={doctorPath(doctor.slug)}
                    className="font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {doctor.name}
                  </Link>
                  <p className="mt-1 text-sm text-clinical-600">
                    {getDoctorRole(doctor, locale)}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {equipment.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.serviceDetail.sections.equipment')}
            </h2>
            <ul className="mt-4 space-y-3">
              {equipment.map((item) => (
                <li key={item.id} className="border border-parchment-200 bg-parchment-50 p-4">
                  <Link
                    to={equipmentPath(item.slug)}
                    className="font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {nt(item.name)}
                  </Link>
                  <p className="mt-1 text-sm text-clinical-600">{nt(item.description)}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {relatedServices.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.serviceDetail.sections.related')}
            </h2>
            <ul className="mt-4 divide-y divide-parchment-200 border border-parchment-200 bg-white">
              {relatedServices.map((related) => (
                <li key={related.id} className="px-4 py-3">
                  <Link
                    to={servicePath(related.slug)}
                    className="font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {nt(related.name)}
                  </Link>
                  <p className="mt-1 text-sm text-clinical-600">{nt(related.summary)}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {contactChannels.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.serviceDetail.sections.contact')}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {contactChannels.map((channel) => (
                <li key={channel.key}>
                  <p className="font-mono text-xs uppercase text-clinical-400">
                    {channel.clinicStreet}
                    {channel.label ? ` · ${nt(channel.label)}` : ''}
                  </p>
                  <a
                    href={channel.href}
                    className="mt-1 inline-block font-semibold text-heritage-700 hover:text-heritage-800"
                  >
                    {channel.value}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-clinical-500">
              {t('pages.serviceDetail.emergencyNote')}{' '}
              <a
                href={siteConfig.emergencyPhoneHref}
                className="font-semibold text-signal-red hover:text-heritage-800"
              >
                {siteConfig.emergencyPhone}
              </a>
            </p>
          </section>
        )}

        <div className="flex flex-col gap-3 border-t border-parchment-200 pt-8 sm:flex-row sm:items-center">
          <ButtonLink to={appointmentHref} size="lg">
            {t('pages.serviceDetail.appointmentCta', { name: nt(service.name) })}
          </ButtonLink>
          <Link
            to={path('services')}
            className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
          >
            {t('pages.serviceDetail.backToServices')}
          </Link>
        </div>
      </div>
    </Section>
  )
}

export function ServiceProfileLink({
  service,
  className,
}: {
  service: Service
  className?: string
}) {
  const { t, servicePath } = useI18n()

  return (
    <Link
      to={servicePath(service.slug)}
      className={
        className ??
        'text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline'
      }
    >
      {t('pages.serviceDetail.viewService')}
    </Link>
  )
}
