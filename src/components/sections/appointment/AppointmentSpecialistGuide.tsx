import { Link } from 'react-router-dom'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { DocPhoto } from '@/components/ui/DocPhoto'
import {
  getDoctorsByClinic,
  getDoctorPrimaryContact,
  getDoctorRole,
  t as netvetT,
} from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'

function initials(name: string): string {
  return name
    .replace(/^Dr\.\s*/, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}

export function AppointmentSpecialistGuide() {
  const { t, path, appointmentPath, locale, nt } = useI18n()
  const lehelSpecialists = getDoctorsByClinic('lehel-20')

  return (
    <Section tone="default" id="specialists" className="scroll-mt-28">
      <SectionLabel
        label={t('pages.appointment.specialists.label')}
        title={t('pages.appointment.specialists.title')}
        description={t('pages.appointment.specialists.description')}
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {lehelSpecialists.map((doctor) => {
          const role = getDoctorRole(doctor, locale)
          const contact = getDoctorPrimaryContact(doctor)
          const consultingHours = doctor.consultingHours
            ? netvetT(doctor.consultingHours, locale)
            : undefined
          const lastName = doctor.name.split(' ').slice(-1)[0] ?? doctor.name

          return (
            <article
              key={doctor.id}
              className="grid gap-6 border border-parchment-200 bg-parchment-50 p-6 sm:grid-cols-[auto_1fr] sm:p-8"
            >
              <DocPhoto
                variant="portrait"
                aspect="portrait"
                src={doctor.image || undefined}
                alt={`${doctor.name} — ${role}`}
                initials={doctor.image ? undefined : initials(doctor.name)}
                label={doctor.credentials ? nt(doctor.credentials) : undefined}
                caption={`${doctor.name} — ${role}`}
                className="w-28 shrink-0 [&_figcaption]:sr-only"
              />
              <div>
                <h3 className="text-xl font-semibold text-heritage-900">
                  {doctor.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-clinical-600">
                  {role}
                </p>
                {doctor.bio && (
                  <p className="mt-4 text-sm leading-relaxed text-clinical-600">
                    {nt(doctor.bio)}
                  </p>
                )}
                <dl className="mt-5 space-y-2 border-t border-parchment-200 pt-5 text-sm">
                  {consultingHours && (
                    <div className="flex gap-4">
                      <dt className="w-16 shrink-0 font-mono text-xs uppercase text-clinical-400">
                        {t('common.hours')}
                      </dt>
                      <dd className="text-clinical-700">{consultingHours}</dd>
                    </div>
                  )}
                  {contact && (
                    <div className="flex gap-4">
                      <dt className="w-16 shrink-0 font-mono text-xs uppercase text-clinical-400">
                        {t('common.direct')}
                      </dt>
                      <dd>
                        <a
                          href={contact.href}
                          className="font-semibold text-heritage-700 hover:text-heritage-800"
                        >
                          {contact.value}
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
                <Link
                  to={appointmentPath({ clinic: 'lehel-20', hash: 'booking-form' })}
                  className="mt-5 inline-flex text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
                >
                  {t('pages.appointment.specialists.bookWith', { name: lastName })}
                </Link>
              </div>
            </article>
          )
        })}
      </div>

      <p className="mt-8 text-sm text-clinical-600">
        {t('pages.appointment.specialists.nogradiNote')}{' '}
        <Link
          to={path('team')}
          className="font-semibold text-heritage-700 underline-offset-4 hover:underline"
        >
          {t('common.fullTeamDirectory')}
        </Link>
      </p>
    </Section>
  )
}
