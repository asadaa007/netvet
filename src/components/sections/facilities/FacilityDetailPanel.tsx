import { Link } from 'react-router-dom'
import type { Facility } from '@/data/netvet/types'
import {
  getClinicById,
  getDoctorRole,
  getDoctorsByFacility,
  getEquipmentByFacility,
  getRelatedFacilities,
  getServicesByFacility,
} from '@/data/netvet'
import { clinicPhoto, facilityCatalogPhoto } from '@/config/images'
import { siteConfig } from '@/config/site'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { ButtonLink } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { useI18n } from '@/i18n/useI18n'
import { cn } from '@/lib/utils'
import { EquipmentProfileLink } from '@/components/sections/equipment/EquipmentDetailPanel'

type FacilityDetailPanelProps = {
  facility: Facility
}

export function FacilityDetailPanel({ facility }: FacilityDetailPanelProps) {
  const { t, nt, path, doctorPath, servicePath, equipmentPath, facilityPath, locale } =
    useI18n()

  const clinic = getClinicById(facility.clinicId)
  const equipment = getEquipmentByFacility(facility.id)
  const services = getServicesByFacility(facility.id)
  const doctors = getDoctorsByFacility(facility.id)
  const relatedFacilities = getRelatedFacilities(facility)
  const heroPhoto = clinicPhoto(facility.clinicId)
  const cardPhoto = facilityCatalogPhoto(facility.id, facility.clinicId)

  const appointmentHref = `${path('appointment')}?clinic=${facility.clinicId}`

  const contactChannels =
    clinic?.contacts
      .filter((contact) => contact.type !== 'emergency')
      .map((contact) => ({
        key: `${clinic.id}-${contact.type}-${contact.value}`,
        label: contact.label,
        value: contact.value,
        href: contact.href,
      })) ?? []

  return (
    <Section tone="default" decor="imaging-facilities">
      <div className="ds-content-detail-stack">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
          {heroPhoto && (
            <DocPhoto
              variant="heritage"
              aspect="hero"
              src={heroPhoto}
              alt={clinic ? `${nt(facility.name)} — ${clinic.address.street}` : nt(facility.name)}
              label={clinic?.address.street}
              caption={nt(facility.name)}
              className="lg:order-2"
            />
          )}

          <div className={cn('min-w-0', heroPhoto && 'lg:order-1')}>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-heritage-600">
              {clinic?.address.street}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-clinical-700 sm:text-xl">
              {nt(facility.description)}
            </p>

            {facility.features && facility.features.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-2">
                {facility.features.map((feature) => (
                  <li
                    key={feature.en}
                    className="border border-heritage-200 bg-parchment-50 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-wider text-heritage-800"
                  >
                    {nt(feature)}
                  </li>
                ))}
              </ul>
            )}

            {clinic && (
              <div className="mt-8 border border-parchment-200 bg-white p-5">
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                  {t('pages.facilities.detail.sections.clinic')}
                </p>
                <Link
                  to={`${path('locations')}#${clinic.id}`}
                  className="mt-2 inline-block font-semibold text-heritage-900 hover:text-heritage-700"
                >
                  {clinic.address.street}
                </Link>
                <p className="mt-1 text-sm text-clinical-600">{nt(clinic.role)}</p>
              </div>
            )}
          </div>
        </div>

        {cardPhoto && cardPhoto !== heroPhoto && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.facilities.detail.sections.photography')}
            </h2>
            <DocPhoto
              variant="clinical"
              aspect="landscape"
              src={cardPhoto}
              alt={nt(facility.name)}
              label={t('pages.facilities.detail.sections.equipment')}
              caption={nt(facility.name)}
              className="mt-4"
            />
          </section>
        )}

        {equipment.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.facilities.detail.sections.equipment')}
            </h2>
            <ul className="mt-4 space-y-3">
              {equipment.map((item) => (
                <li key={item.id} className="border border-parchment-200 bg-white p-4">
                  <Link
                    to={equipmentPath(item.slug)}
                    className="font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {nt(item.name)}
                  </Link>
                  <p className="mt-1 text-sm text-clinical-600">{nt(item.description)}</p>
                  <EquipmentProfileLink item={item} className="mt-3 inline-flex" />
                </li>
              ))}
            </ul>
          </section>
        )}

        {services.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.facilities.detail.sections.services')}
            </h2>
            <ul className="mt-4 divide-y divide-parchment-200 border border-parchment-200 bg-white">
              {services.map((service) => (
                <li key={service.id} className="px-4 py-3">
                  <Link
                    to={servicePath(service.slug)}
                    className="font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {nt(service.name)}
                  </Link>
                  <p className="mt-1 text-sm text-clinical-600">{nt(service.summary)}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {doctors.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.facilities.detail.sections.doctors')}
            </h2>
            <ul className="mt-4 space-y-3">
              {doctors.map((doctor) => (
                <li key={doctor.id} className="border border-parchment-200 bg-parchment-50 p-4">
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

        {relatedFacilities.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.facilities.detail.sections.relatedFacilities')}
            </h2>
            <ul className="mt-4 divide-y divide-parchment-200 border border-parchment-200 bg-white">
              {relatedFacilities.map((related) => (
                <li key={related.id} className="px-4 py-3">
                  <Link
                    to={facilityPath(related.slug)}
                    className="font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {nt(related.name)}
                  </Link>
                  <p className="mt-1 text-sm text-clinical-600">{nt(related.description)}</p>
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
                  {channel.label && (
                    <p className="font-mono text-xs uppercase text-clinical-400">
                      {nt(channel.label)}
                    </p>
                  )}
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
            {t('pages.facilities.appointmentCta', { name: nt(facility.name) })}
          </ButtonLink>
          <Link
            to={path('facilities')}
            className="ds-link-cta"
          >
            {t('pages.facilities.backToFacilities')}
          </Link>
        </div>
      </div>
    </Section>
  )
}

export function FacilityProfileLink({
  facility,
  className,
}: {
  facility: Facility
  className?: string
}) {
  const { t, facilityPath } = useI18n()

  return (
    <Link
      to={facilityPath(facility.slug)}
      className={cn('ds-link-cta', className)}
    >
      {t('pages.facilities.viewFacility')}
    </Link>
  )
}
