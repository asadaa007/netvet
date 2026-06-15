import { Link } from 'react-router-dom'
import type { Doctor } from '@/data/netvet/types'
import {
  getClinicsByDoctor,
  getDoctorFocusAreas,
  getDoctorRole,
  getEquipmentByDoctor,
  getServicesByDoctor,
} from '@/data/netvet'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { ButtonLink } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { formatClinicHours } from '@/lib/formatClinicHours'
import { useI18n } from '@/i18n/useI18n'

function initials(name: string): string {
  return name
    .replace(/^Dr\.\s*/, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

type DoctorProfilePanelProps = {
  doctor: Doctor
}

export function DoctorProfilePanel({ doctor }: DoctorProfilePanelProps) {
  const { t, nt, path, servicePath, equipmentPath, locale } = useI18n()

  const role = getDoctorRole(doctor, locale)
  const focusAreas = getDoctorFocusAreas(doctor, locale)
  const services = getServicesByDoctor(doctor.id)
  const equipment = getEquipmentByDoctor(doctor.id)
  const clinics = getClinicsByDoctor(doctor.id)
  const primaryClinic = clinics.find((clinic) => clinic.id === doctor.clinicId) ?? clinics[0]

  const consultingHours = doctor.consultingHours
    ? nt(doctor.consultingHours)
    : doctor.hours
      ? formatClinicHours(doctor.hours.schedule, {
          monFri: t('openingHours.monFri'),
          saturday: t('openingHours.saturday'),
          closed: t('openingHours.closed'),
        }).join(' · ')
      : undefined

  const appointmentHref = primaryClinic
    ? `${path('appointment')}?clinic=${primaryClinic.id}`
    : path('appointment')

  return (
    <Section tone="default">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
            {t('pages.doctorProfile.sections.portrait')}
          </p>
          <DocPhoto
            variant="portrait"
            aspect="portrait"
            src={doctor.image}
            alt={`${doctor.name} — ${role}`}
            initials={doctor.image ? undefined : initials(doctor.name)}
            label={doctor.credentials ? nt(doctor.credentials) : doctor.title}
            caption={`${doctor.name} — ${role}`}
            className="mt-4"
          />
        </div>

        <div className="ds-content-detail-stack">
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.doctorProfile.sections.affiliations')}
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
                  {clinic.id === doctor.clinicId && (
                    <p className="mt-2 font-mono text-xs uppercase text-heritage-600">
                      {t('common.clinic')}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {focusAreas.length > 0 && (
            <section>
              <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.doctorProfile.sections.expertise')}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <li
                    key={area}
                    className="border border-parchment-200 bg-white px-3 py-1.5 text-sm text-clinical-700"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {doctor.bio && (
            <section>
              <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.doctorProfile.sections.biography')}
              </h2>
              {doctor.quote && (
                <blockquote className="mt-4 border-l-2 border-heritage-400 pl-5">
                  <p className="font-display text-lg italic leading-relaxed text-clinical-700">
                    {nt(doctor.quote)}
                  </p>
                </blockquote>
              )}
              <p className="mt-4 text-base leading-relaxed text-clinical-700">{nt(doctor.bio)}</p>
            </section>
          )}

          {consultingHours && (
            <section>
              <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.doctorProfile.sections.hours')}
              </h2>
              <p className="mt-3 text-sm text-clinical-700">{consultingHours}</p>
              {doctor.hours?.note && (
                <p className="mt-2 text-xs text-clinical-500">{nt(doctor.hours.note)}</p>
              )}
            </section>
          )}

          {doctor.contacts.length > 0 && (
            <section>
              <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.doctorProfile.sections.contact')}
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                {doctor.contacts.map((contact) => (
                  <div key={`${contact.type}-${contact.value}`}>
                    {contact.label && (
                      <dt className="font-mono text-xs uppercase text-clinical-400">
                        {nt(contact.label)}
                      </dt>
                    )}
                    <dd className={contact.label ? 'mt-1' : undefined}>
                      <a
                        href={contact.href}
                        className="font-semibold text-heritage-700 hover:text-heritage-800"
                      >
                        {contact.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {services.length > 0 && (
            <section>
              <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.doctorProfile.sections.services')}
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

          {equipment.length > 0 && (
            <section>
              <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.doctorProfile.sections.equipment')}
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

          {clinics.length > 0 && (
            <section>
              <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                {t('pages.doctorProfile.sections.clinics')}
              </h2>
              <ul className="mt-4 space-y-3">
                {clinics.map((clinic) => (
                  <li key={clinic.id}>
                    <Link
                      to={`${path('locations')}#${clinic.id}`}
                      className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
                    >
                      {clinic.address.street} — {nt(clinic.role)}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="flex flex-col gap-3 border-t border-parchment-200 pt-8 sm:flex-row sm:items-center">
            <ButtonLink to={appointmentHref} size="lg">
              {t('pages.doctorProfile.appointmentCta', { name: doctor.name })}
            </ButtonLink>
            <Link
              to={path('team')}
              className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
            >
              {t('pages.doctorProfile.backToTeam')}
            </Link>
          </div>
        </div>
      </div>
    </Section>
  )
}

export function DoctorProfileLink({
  doctor,
  className,
}: {
  doctor: Doctor
  className?: string
}) {
  const { t, doctorPath } = useI18n()

  return (
    <Link
      to={doctorPath(doctor.slug)}
      className={className ?? 'text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline'}
    >
      {t('pages.doctorProfile.viewProfile')}
    </Link>
  )
}
