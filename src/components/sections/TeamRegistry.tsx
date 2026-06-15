import { Link } from 'react-router-dom'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { ButtonLink } from '@/components/ui/Button'
import { DoctorProfileLink } from '@/components/sections/doctors/DoctorProfilePanel'
import {
  doctors,
  getDoctorsByClinic,
  getDoctorFocusAreas,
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

export function TeamRegistry() {
  const { t, nt, path, doctorPath, locale } = useI18n()
  const lehelTeam = getDoctorsByClinic('lehel-20')
  const nogradiTeam = doctors.filter((doctor) => doctor.clinicId !== 'lehel-20')

  return (
    <>
      <div className="space-y-20">
        {lehelTeam.map((doctor, index) => {
          const role = getDoctorRole(doctor, locale)
          const focusAreas = getDoctorFocusAreas(doctor, locale)
          const contact = getDoctorPrimaryContact(doctor)
          const consultingHours = doctor.consultingHours
            ? nt(doctor.consultingHours)
            : undefined

          return (
            <article
              key={doctor.id}
              id={doctor.id}
              className={`grid items-start gap-10 scroll-mt-28 lg:grid-cols-2 lg:gap-16 ${
                index % 2 === 1 ? 'lg:[direction:rtl]' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
                <Link to={doctorPath(doctor.slug)} aria-hidden="true" tabIndex={-1}>
                  <DocPhoto
                    variant="portrait"
                    aspect="portrait"
                    src={doctor.image || undefined}
                    alt={`${doctor.name} — ${role}`}
                    initials={doctor.image ? undefined : initials(doctor.name)}
                    label={doctor.credentials ? nt(doctor.credentials) : undefined}
                    caption={`${doctor.name} — ${role}`}
                    className="mx-auto max-w-md lg:mx-0"
                  />
                </Link>
              </div>

              <div className={index % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
                <p className="font-mono text-xs uppercase tracking-wider text-heritage-600">
                  {t('sections.teamRegistry.lehelLabel')}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-heritage-900 sm:text-3xl">
                  <Link
                    to={doctorPath(doctor.slug)}
                    className="hover:text-heritage-700"
                  >
                    {doctor.name}
                  </Link>
                </h2>
                <p className="mt-1 text-sm font-medium text-clinical-600">{role}</p>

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

                {focusAreas.length > 0 && (
                  <ul className="mt-5 space-y-1 text-sm text-clinical-700">
                    {focusAreas.map((area) => (
                      <li
                        key={area}
                        className="before:mr-2 before:text-heritage-600 before:content-['—']"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                )}

                <dl className="mt-6 space-y-2 border-t border-parchment-200 pt-6 text-sm">
                  {consultingHours && (
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 font-mono text-xs uppercase text-clinical-400">
                        {t('common.hours')}
                      </dt>
                      <dd>{consultingHours}</dd>
                    </div>
                  )}
                  {contact && (
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 font-mono text-xs uppercase text-clinical-400">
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

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <ButtonLink to={`${path('appointment')}?clinic=lehel-20`} size="sm">
                    {t('common.requestAppointmentShort')}
                  </ButtonLink>
                  <DoctorProfileLink doctor={doctor} />
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mt-24 border-t border-parchment-200 pt-16">
        <p className="font-mono text-xs uppercase tracking-wider text-clinical-400">
          {t('sections.teamRegistry.nogradiLabel')}
        </p>
        <div className="mt-8 border border-parchment-200">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-parchment-200 bg-parchment-100">
                <th className="px-6 py-3 font-mono text-xs uppercase tracking-wider text-clinical-400">
                  {t('sections.teamRegistry.name')}
                </th>
                <th className="hidden px-6 py-3 font-mono text-xs uppercase tracking-wider text-clinical-400 sm:table-cell">
                  {t('sections.teamRegistry.role')}
                </th>
                <th className="px-6 py-3 font-mono text-xs uppercase tracking-wider text-clinical-400">
                  {t('sections.teamRegistry.credentials')}
                </th>
              </tr>
            </thead>
            <tbody>
              {nogradiTeam.map((doctor) => {
                const role = getDoctorRole(doctor, locale)
                return (
                  <tr
                    key={doctor.id}
                    className="border-b border-parchment-200 last:border-b-0"
                  >
                    <td className="px-6 py-4">
                      <Link
                        to={doctorPath(doctor.slug)}
                        className="font-semibold text-heritage-900 hover:text-heritage-700"
                      >
                        {doctor.name}
                      </Link>
                      <p className="mt-1 text-clinical-600 sm:hidden">{role}</p>
                      <DoctorProfileLink doctor={doctor} className="mt-2 inline-flex" />
                    </td>
                    <td className="hidden px-6 py-4 text-clinical-600 sm:table-cell">
                      {role}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-clinical-500">
                      {doctor.credentials ? nt(doctor.credentials) : '—'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {nogradiTeam.map((doctor) => (
          <details key={doctor.id} className="mt-4 border border-parchment-200 sm:hidden">
            <summary className="cursor-pointer px-4 py-3 font-semibold text-heritage-900">
              {doctor.name} — {t('sections.teamRegistry.bio')}
            </summary>
            {doctor.bio && (
              <p className="border-t border-parchment-200 px-4 py-3 text-sm text-clinical-600">
                {nt(doctor.bio)}
              </p>
            )}
            <div className="border-t border-parchment-200 px-4 py-3">
              <DoctorProfileLink doctor={doctor} />
            </div>
          </details>
        ))}

        <div className="mt-8 hidden space-y-8 sm:block">
          {nogradiTeam.map((doctor) => (
            <article key={doctor.id} id={doctor.id} className="max-w-3xl scroll-mt-28">
              <h3 className="font-semibold text-heritage-900">
                <Link
                  to={doctorPath(doctor.slug)}
                  className="hover:text-heritage-700"
                >
                  {doctor.name}
                </Link>
              </h3>
              {doctor.bio && (
                <p className="mt-2 text-sm leading-relaxed text-clinical-600">
                  {nt(doctor.bio)}
                </p>
              )}
              <DoctorProfileLink doctor={doctor} className="mt-3 inline-flex" />
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
