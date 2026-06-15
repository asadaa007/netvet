import { Link } from 'react-router-dom'
import type { Equipment } from '@/data/netvet/types'
import {
  getDoctorsByEquipment,
  getFacilitiesByEquipment,
  getRelatedEquipment,
  getServicesByEquipment,
  getClinicById,
} from '@/data/netvet'
import { equipmentCatalogPhoto } from '@/config/images'
import { siteConfig } from '@/config/site'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { ButtonLink } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { useI18n } from '@/i18n/useI18n'
import { cn } from '@/lib/utils'

type EquipmentDetailPanelProps = {
  item: Equipment
}

const categoryPhotoVariant: Record<string, 'heritage' | 'clinical'> = {
  imaging: 'clinical',
  diagnostic: 'clinical',
  dental: 'heritage',
  surgical: 'clinical',
}

export function EquipmentDetailPanel({ item }: EquipmentDetailPanelProps) {
  const { t, nt, path, doctorPath, servicePath, equipmentPath, facilityPath } = useI18n()

  const clinics = item.clinicIds
    .map((id) => getClinicById(id))
    .filter((clinic): clinic is NonNullable<typeof clinic> => Boolean(clinic))
  const services = getServicesByEquipment(item.id)
  const doctors = getDoctorsByEquipment(item.id)
  const relatedEquipment = getRelatedEquipment(item)
  const relatedFacilities = getFacilitiesByEquipment(item.id)
  const photo = equipmentCatalogPhoto(item.id, item.clinicIds)
  const primaryClinic = clinics[0]
  const categoryLabel = t(`pages.equipment.detail.categories.${item.category}`)

  const appointmentHref = primaryClinic
    ? `${path('appointment')}?clinic=${primaryClinic.id}`
    : path('appointment')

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
    <Section tone="default" decor="imaging-equipment">
      <div className="ds-content-detail-stack">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-heritage-600">
              {categoryLabel}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-clinical-700 sm:text-xl">
              {nt(item.description)}
            </p>
            {primaryClinic && (
              <div className="mt-8 border border-parchment-200 bg-parchment-50 p-5">
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                  {t('pages.equipment.detail.sections.clinics')}
                </p>
                <Link
                  to={`${path('locations')}#${primaryClinic.id}`}
                  className="mt-2 inline-block font-semibold text-heritage-900 hover:text-heritage-700"
                >
                  {primaryClinic.address.street}
                </Link>
                <p className="mt-1 text-sm text-clinical-600">{nt(primaryClinic.role)}</p>
              </div>
            )}
          </div>

          {photo && (
            <DocPhoto
              variant={categoryPhotoVariant[item.category] ?? 'clinical'}
              aspect="hero"
              src={photo}
              alt={nt(item.name)}
              label={categoryLabel}
              caption={primaryClinic?.address.street ?? nt(item.name)}
            />
          )}
        </div>

        {clinics.length > 1 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.equipment.detail.sections.clinics')}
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

        {services.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.equipment.detail.sections.services')}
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
              {t('pages.equipment.detail.sections.doctors')}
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
                </li>
              ))}
            </ul>
          </section>
        )}

        {relatedEquipment.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.equipment.detail.sections.relatedEquipment')}
            </h2>
            <ul className="mt-4 divide-y divide-parchment-200 border border-parchment-200 bg-white">
              {relatedEquipment.map((related) => (
                <li key={related.id} className="px-4 py-3">
                  <Link
                    to={equipmentPath(related.slug)}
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

        {relatedFacilities.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.equipment.detail.sections.relatedFacilities')}
            </h2>
            <ul className="mt-4 divide-y divide-parchment-200 border border-parchment-200 bg-white">
              {relatedFacilities.map((facility) => (
                <li key={facility.id} className="px-4 py-3">
                  <Link
                    to={facilityPath(facility.slug)}
                    className="font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {nt(facility.name)}
                  </Link>
                  <p className="mt-1 text-sm text-clinical-600">{nt(facility.description)}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {contactChannels.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.equipment.detail.sections.contact')}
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
            {t('pages.equipment.appointmentCta')}
          </ButtonLink>
          <Link
            to={path('equipment')}
            className="ds-link-cta"
          >
            {t('pages.equipment.backToEquipment')}
          </Link>
        </div>
      </div>
    </Section>
  )
}

export function EquipmentProfileLink({
  item,
  className,
}: {
  item: Equipment
  className?: string
}) {
  const { t, equipmentPath } = useI18n()

  return (
    <Link
      to={equipmentPath(item.slug)}
      className={cn('ds-link-cta', className)}
    >
      {t('pages.equipment.viewEquipment')}
    </Link>
  )
}
