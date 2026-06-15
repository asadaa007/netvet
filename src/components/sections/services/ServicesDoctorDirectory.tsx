import { Link } from 'react-router-dom'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { ButtonLink } from '@/components/ui/Button'
import { DoctorProfileLink } from '@/components/sections/doctors/DoctorProfilePanel'
import {
  services as netvetServices,
  getDoctorsByClinic,
  getDoctorsByService,
  getClinicById,
  getDoctorPrimaryContact,
  getDoctorRole,
} from '@/data/netvet'
import { teamPhoto } from '@/config/images'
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

const featuredServices = netvetServices.filter(
  (service) => service.featured || service.doctorIds?.length,
)

export function ServicesDoctorDirectory() {
  const { t, nt, path, doctorPath, servicePath, locale } = useI18n()
  const lehelDoctors = getDoctorsByClinic('lehel-20')

  return (
    <Section tone="default" id="doctors" className="scroll-mt-28">
      <SectionLabel
        label={t('pages.services.nav.doctors')}
        title={t('sections.specialists.title')}
        description={t('sections.specialists.description')}
      />

      <div className="mt-14 space-y-12">
        {featuredServices.map((service) => {
          const doctors = getDoctorsByService(service.id)
          if (doctors.length === 0) return null

          return (
            <article
              key={service.id}
              className="border border-parchment-200 bg-parchment-50 p-6 sm:p-8"
            >
              <header className="flex flex-col gap-2 border-b border-parchment-200 pb-6 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <p className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                    {t('pages.services.nav.specialty')}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-heritage-900">
                    <Link
                      to={servicePath(service.slug)}
                      className="hover:text-heritage-700"
                    >
                      {nt(service.name)}
                    </Link>
                  </h3>
                </div>
                <Link
                  to={`${path('appointment')}?service=${service.slug}`}
                  className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
                >
                  {t('pages.services.booking.bookService')}
                </Link>
              </header>

              <ul className="mt-6 divide-y divide-parchment-200">
                {doctors.map((doctor) => {
                  const role = getDoctorRole(doctor, locale)
                  const contact = getDoctorPrimaryContact(doctor)
                  const image = doctor.image ?? teamPhoto(doctor.id)
                  const clinic = getClinicById(doctor.clinicId)

                  return (
                    <li
                      key={doctor.id}
                      className="grid gap-4 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-center"
                    >
                      <Link to={doctorPath(doctor.slug)} className="shrink-0">
                        <DocPhoto
                          variant="portrait"
                          aspect="square"
                          src={image || undefined}
                          alt={`${doctor.name} — ${role}`}
                          initials={image ? undefined : initials(doctor.name)}
                          label={doctor.name.split(' ').slice(-1)[0]}
                          caption={role}
                          className="w-16 [&_figcaption]:sr-only"
                        />
                      </Link>
                      <div>
                        <Link
                          to={doctorPath(doctor.slug)}
                          className="font-semibold text-heritage-900 hover:text-heritage-700"
                        >
                          {doctor.name}
                        </Link>
                        <p className="text-sm text-clinical-600">{role}</p>
                        {clinic && (
                          <p className="mt-1 font-mono text-xs text-clinical-400">
                            {clinic.address.street}
                          </p>
                        )}
                      </div>
                      <div className="text-left sm:text-right">
                        {contact && (
                          <a
                            href={contact.href}
                            className="block text-sm font-semibold text-heritage-700 hover:text-heritage-800"
                          >
                            {contact.value}
                          </a>
                        )}
                        <DoctorProfileLink
                          doctor={doctor}
                          className="mt-1 inline-flex text-xs font-semibold text-clinical-500 underline-offset-4 hover:text-heritage-700 hover:underline"
                        />
                      </div>
                    </li>
                  )
                })}
              </ul>
            </article>
          )
        })}
      </div>

      <div className="mt-16 border-t border-parchment-200 pt-16">
        <p className="font-mono text-xs uppercase tracking-wider text-clinical-400">
          {t('sections.teamRegistry.lehelLabel')}
        </p>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {lehelDoctors.map((doctor) => {
            const role = getDoctorRole(doctor, locale)
            return (
              <article
                key={doctor.id}
                className="grid gap-6 border border-parchment-200 bg-parchment-100 p-6 sm:grid-cols-[auto_1fr]"
              >
                <Link to={doctorPath(doctor.slug)} className="shrink-0">
                  <DocPhoto
                    variant="portrait"
                    aspect="portrait"
                    src={doctor.image || undefined}
                    alt={`${doctor.name} — ${role}`}
                    initials={doctor.image ? undefined : initials(doctor.name)}
                    label={doctor.credentials ? nt(doctor.credentials) : undefined}
                    caption={`${doctor.name} — ${role}`}
                    className="w-24 [&_figcaption]:sr-only"
                  />
                </Link>
                <div>
                  <Link
                    to={doctorPath(doctor.slug)}
                    className="text-lg font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {doctor.name}
                  </Link>
                  <p className="text-sm text-clinical-600">{role}</p>
                  {doctor.quote && (
                    <p className="mt-3 font-display text-sm italic text-clinical-700">
                      &ldquo;{nt(doctor.quote)}&rdquo;
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <ButtonLink
                      to={`${path('appointment')}?clinic=lehel-20`}
                      size="sm"
                      variant="outline"
                    >
                      {t('pages.services.booking.requestSpecialty')}
                    </ButtonLink>
                    <DoctorProfileLink doctor={doctor} />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
