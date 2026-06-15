import { Link } from 'react-router-dom'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { ButtonLink } from '@/components/ui/Button'
import {
  getFeaturedDoctors,
  getDoctorPrimaryContact,
  getDoctorRole,
} from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'

function initials(name: string): string {
  const parts = name.replace(/^Dr\.\s*/, '').split(/\s+/)
  return parts
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}

export function SpecialistRows() {
  const { t, nt, path, locale } = useI18n()
  const featured = getFeaturedDoctors()
  const lehelSpecialists = featured.filter(
    (doctor) => doctor.clinicId === 'lehel-20',
  )
  const nogradiLeaders = featured.filter(
    (doctor) => doctor.clinicId !== 'lehel-20',
  )

  return (
    <Section tone="default" decor="specialists">
      <SectionLabel
        label={t('sections.specialists.label')}
        title={t('sections.specialists.title')}
        description={t('sections.specialists.description')}
      />

      <div className="mt-14 space-y-16">
        {lehelSpecialists.map((doctor, index) => {
          const role = getDoctorRole(doctor, locale)
          const contact = getDoctorPrimaryContact(doctor)
          const consultingHours = doctor.consultingHours
            ? nt(doctor.consultingHours)
            : undefined

          return (
            <article
              key={doctor.id}
              className={`grid items-start gap-10 lg:grid-cols-2 lg:gap-16 ${
                index % 2 === 1 ? 'lg:[direction:rtl]' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
                <DocPhoto
                  variant="portrait"
                  aspect="portrait"
                  src={doctor.image || undefined}
                  alt={`${doctor.name} — ${role}`}
                  initials={doctor.image ? undefined : initials(doctor.name)}
                  label={doctor.credentials ? nt(doctor.credentials) : undefined}
                  caption={`${doctor.name} — ${role}`}
                  className="mx-auto max-w-sm lg:mx-0"
                />
              </div>

              <div className={index % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
                <h3 className="text-2xl font-semibold text-heritage-900 sm:text-3xl">
                  {doctor.name}
                </h3>
                <p className="mt-1 font-mono text-sm text-heritage-600">
                  {role}
                </p>

                {doctor.quote && (
                  <blockquote className="mt-6 border-l-2 border-heritage-400 pl-5">
                    <p className="font-display text-lg italic leading-relaxed text-clinical-700">
                      {nt(doctor.quote)}
                    </p>
                  </blockquote>
                )}

                {doctor.bio && (
                  <p className="mt-5 text-sm leading-relaxed text-clinical-600">
                    {nt(doctor.bio)}
                  </p>
                )}

                <dl className="mt-6 space-y-2 border-t border-parchment-200 pt-6 text-sm">
                  {consultingHours && (
                    <div className="flex gap-4">
                      <dt className="w-24 shrink-0 font-mono text-xs uppercase text-clinical-400">
                        {t('common.hours')}
                      </dt>
                      <dd className="font-medium text-heritage-900">
                        {consultingHours}
                      </dd>
                    </div>
                  )}
                  {contact && (
                    <div className="flex gap-4">
                      <dt className="w-24 shrink-0 font-mono text-xs uppercase text-clinical-400">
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
                  <div className="flex gap-4">
                    <dt className="w-24 shrink-0 font-mono text-xs uppercase text-clinical-400">
                      {t('common.clinic')}
                    </dt>
                    <dd className="text-clinical-600">{t('sections.specialists.lehelAddress')}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink to={path('appointment')} size="sm">
                    {t('common.requestAppointmentShort')}
                  </ButtonLink>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {nogradiLeaders.length > 0 && (
        <div className="mt-20 border-t border-parchment-200 pt-16">
          <p className="font-mono text-xs uppercase tracking-wider text-clinical-400">
            {t('sections.specialists.nogradiTeam')}
          </p>
          <ul className="mt-6 divide-y divide-parchment-200">
            {nogradiLeaders.map((doctor) => (
              <li
                key={doctor.id}
                className="grid gap-2 py-5 sm:grid-cols-[1fr_1fr_auto]"
              >
                <span className="font-semibold text-heritage-900">
                  {doctor.name}
                </span>
                <span className="text-sm text-clinical-600">
                  {getDoctorRole(doctor, locale)}
                </span>
                <span className="font-mono text-xs text-clinical-400">
                  {doctor.credentials ? nt(doctor.credentials) : '—'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-10">
        <Link
          to={path('team')}
          className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
        >
          {t('common.fullTeamDirectory')}
        </Link>
      </p>
    </Section>
  )
}
