import { Link } from 'react-router-dom'
import {
  type Clinic,
  getDoctorsByClinic,
  getEquipmentByClinic,
  getFacilitiesByClinic,
  getServicesByClinic,
  getDoctorRole,
  getDoctorPrimaryContact,
} from '@/data/netvet'
import { siteImages } from '@/config/images'
import { siteConfig } from '@/config/site'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { ButtonLink } from '@/components/ui/Button'
import { DoctorProfileLink } from '@/components/sections/doctors/DoctorProfilePanel'
import { formatClinicHours } from '@/lib/formatClinicHours'
import { useI18n } from '@/i18n/useI18n'
import { cn } from '@/lib/utils'

type ClinicDetailPanelProps = {
  clinic: Clinic
  /** Full panel for Locations page; summary for Contact registry. */
  variant?: 'full' | 'summary'
  index?: number
  className?: string
}

const clinicPhotoVariant: Record<string, 'heritage' | 'clinical'> = {
  'nogradi-17': 'heritage',
  'nogradi-22': 'clinical',
  'lehel-20': 'heritage',
}

export function ClinicDetailPanel({
  clinic,
  variant = 'full',
  index,
  className,
}: ClinicDetailPanelProps) {
  const { t, nt, path, doctorPath, servicePath, equipmentPath, facilityPath, locale } = useI18n()
  const isFull = variant === 'full'

  const doctors = getDoctorsByClinic(clinic.id)
  const services = getServicesByClinic(clinic.id)
  const equipment = getEquipmentByClinic(clinic.id)
  const facilities = getFacilitiesByClinic(clinic.id)
  const hoursLines = formatClinicHours(clinic.hours.schedule, {
    monFri: t('openingHours.monFri'),
    saturday: t('openingHours.saturday'),
    closed: t('openingHours.closed'),
  })

  const photoSrc = siteImages.clinics[clinic.id as keyof typeof siteImages.clinics]
  const appointmentHref = `${path('appointment')}?clinic=${clinic.id}`

  return (
    <article
      id={clinic.id}
      className={cn(
        'scroll-mt-28 border-b border-parchment-200 bg-parchment-50 last:border-b-0',
        variant === 'summary' ? 'p-6 sm:p-8' : 'py-16 first:pt-0',
        className,
      )}
    >
      <div className={cn(isFull && 'grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16')}>
        <div>
          {isFull && index !== undefined && (
            <p className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.locations.clinicOf', { n: String(index + 1) })}
            </p>
          )}

          <header className={cn('flex flex-col gap-2', isFull ? 'mt-2' : 'sm:flex-row sm:items-baseline sm:justify-between')}>
            <div>
              <p className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {clinic.address.formatted}
              </p>
              <h2 className="mt-1 text-xl font-semibold text-heritage-900 sm:text-2xl lg:text-3xl">
                {nt(clinic.role)}
              </h2>
            </div>
            {!isFull && (
              <a
                href={clinic.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
              >
                {t('common.openMap')}
              </a>
            )}
          </header>

          {isFull && photoSrc && (
            <DocPhoto
              variant={clinicPhotoVariant[clinic.id] ?? 'heritage'}
              src={photoSrc}
              alt={clinic.name}
              caption={nt(clinic.role)}
              label={clinic.address.street}
              aspect="wide"
              className="mt-8"
            />
          )}

          <p className="mt-4 text-sm leading-relaxed text-clinical-600 sm:text-base">
            {nt(clinic.description)}
          </p>

          {clinic.directions && (
            <p className="mt-4 border-l-2 border-heritage-400 pl-4 text-sm leading-relaxed text-clinical-600">
              {nt(clinic.directions)}
            </p>
          )}

          {isFull && (
            <div className="mt-10">
              <h3 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.locations.sections.address')}
              </h3>
              <address className="mt-3 not-italic text-sm text-clinical-700 sm:text-base">
                <p className="font-semibold text-heritage-900">{clinic.address.street}</p>
                <p>
                  {clinic.address.postalCode} {clinic.address.city}
                </p>
                <p>{clinic.address.country}</p>
                <a
                  href={clinic.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block font-semibold text-heritage-700 underline-offset-4 hover:underline"
                >
                  {t('common.openMap')}
                </a>
              </address>
            </div>
          )}
        </div>

        <div className={cn(isFull && 'space-y-10')}>
          <dl className={cn('grid gap-6', isFull ? 'sm:grid-cols-2' : 'sm:grid-cols-2')}>
            <div>
              <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.locations.sections.contact')}
              </dt>
              <dd className="mt-2 space-y-2 text-sm">
                {clinic.contacts
                  .filter((c) => c.type !== 'emergency')
                  .map((contact) => (
                    <div key={`${contact.type}-${contact.value}`}>
                      {contact.label && (
                        <span className="block text-xs text-clinical-500">
                          {nt(contact.label)}
                        </span>
                      )}
                      <a
                        href={contact.href}
                        className="font-medium text-heritage-900 hover:text-heritage-700"
                      >
                        {contact.value}
                      </a>
                    </div>
                  ))}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.locations.sections.hours')}
              </dt>
              <dd className="mt-2 space-y-1 text-sm text-clinical-700">
                {hoursLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                {clinic.hours.note && (
                  <p className="mt-2 text-xs text-clinical-500">{nt(clinic.hours.note)}</p>
                )}
              </dd>
            </div>
          </dl>

          {isFull && doctors.length > 0 && (
            <section>
              <h3 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.locations.sections.doctors')}
              </h3>
              <ul className="mt-4 space-y-4">
                {doctors.map((doctor) => {
                  const contact = getDoctorPrimaryContact(doctor)
                  return (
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
                      {doctor.consultingHours && (
                        <p className="mt-1 text-sm text-clinical-600">
                          {nt(doctor.consultingHours)}
                        </p>
                      )}
                      {contact && (
                        <a
                          href={contact.href}
                          className="mt-2 inline-block text-sm font-medium text-heritage-700 hover:underline"
                        >
                          {contact.value}
                        </a>
                      )}
                      <DoctorProfileLink
                        doctor={doctor}
                        className="mt-3 inline-flex text-xs font-semibold text-clinical-500 underline-offset-4 hover:text-heritage-700 hover:underline"
                      />
                    </li>
                  )
                })}
              </ul>
            </section>
          )}

          {isFull && services.length > 0 && (
            <section>
              <h3 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.locations.sections.services')}
              </h3>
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

          {isFull && equipment.length > 0 && (
            <section>
              <h3 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.locations.sections.equipment')}
              </h3>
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
                  </li>
                ))}
              </ul>
            </section>
          )}

          {isFull && facilities.length > 0 && (
            <section>
              <h3 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.locations.sections.facilities')}
              </h3>
              <ul className="mt-4 space-y-4">
                {facilities.map((facility) => (
                  <li key={facility.id} className="border border-parchment-200 bg-white p-4">
                    <Link
                      to={facilityPath(facility.slug)}
                      className="font-semibold text-heritage-900 hover:text-heritage-700"
                    >
                      {nt(facility.name)}
                    </Link>
                    <p className="mt-1 text-sm text-clinical-600">{nt(facility.description)}</p>
                    {facility.features && facility.features.length > 0 && (
                      <ul className="mt-3 space-y-1">
                        {facility.features.map((feature) => (
                          <li
                            key={feature.en}
                            className="text-sm text-clinical-700 before:mr-2 before:text-heritage-600 before:content-['—']"
                          >
                            {nt(feature)}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {isFull && (
            <section>
              <h3 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.locations.sections.map')}
              </h3>
              <iframe
                title={t('pages.locations.mapTitle', { street: clinic.address.street })}
                src={clinic.mapEmbedUrl}
                className="mt-4 h-72 w-full border border-parchment-200 sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </section>
          )}

          <div className={cn(isFull ? 'pt-2' : 'mt-6')}>
            {isFull ? (
              <ButtonLink to={appointmentHref} size="lg">
                {t('pages.locations.appointmentAt')}
              </ButtonLink>
            ) : (
              <Link
                to={appointmentHref}
                className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
              >
                {t('pages.locations.appointmentAt')} →
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export function LocationsEmergencyNote() {
  const { t } = useI18n()

  return (
    <article className="bg-parchment-100 px-6 py-4 sm:px-8">
      <p className="text-xs text-clinical-500">
        {t('pages.locations.emergencyNote')}{' '}
        <a
          href={siteConfig.emergencyPhoneHref}
          className="font-semibold text-signal-red"
        >
          {siteConfig.emergencyPhone}
        </a>
      </p>
    </article>
  )
}
