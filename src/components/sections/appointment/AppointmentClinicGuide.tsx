import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { ButtonLink, ButtonAnchor } from '@/components/ui/Button'
import { clinicPhoto } from '@/config/images'
import { clinics } from '@/data/netvet'
import { formatClinicHours } from '@/lib/formatClinicHours'
import { useI18n } from '@/i18n/useI18n'

const clinicNoteKeys: Record<string, string> = {
  'nogradi-17': 'pages.appointment.clinics.notes.nogradi17',
  'nogradi-22': 'pages.appointment.clinics.notes.nogradi22',
  'lehel-20': 'pages.appointment.clinics.notes.lehel20',
}

const clinicPhotoVariant: Record<string, 'heritage' | 'clinical'> = {
  'nogradi-17': 'heritage',
  'nogradi-22': 'clinical',
  'lehel-20': 'heritage',
}

export function AppointmentClinicGuide() {
  const { t, nt, appointmentPath } = useI18n()

  return (
    <Section tone="heritage" id="clinic-selection" className="scroll-mt-28">
      <SectionLabel
        label={t('pages.appointment.clinics.label')}
        title={t('pages.appointment.clinics.title')}
        description={t('pages.appointment.clinics.description')}
      />

      <div className="ds-section-body-lg space-y-12">
        {clinics.map((clinic, index) => {
          const photoSrc = clinicPhoto(clinic.id)
          const noteKey = clinicNoteKeys[clinic.id]
          const hoursLines = formatClinicHours(clinic.hours.schedule, {
            monFri: t('openingHours.monFri'),
            saturday: t('openingHours.saturday'),
            closed: t('openingHours.closed'),
          })

          return (
            <article
              key={clinic.id}
              className="ds-panel overflow-hidden"
            >
              {photoSrc && (
                <DocPhoto
                  variant={clinicPhotoVariant[clinic.id] ?? 'heritage'}
                  aspect="wide"
                  src={photoSrc}
                  alt={clinic.name}
                  label={clinic.address.street}
                  caption={nt(clinic.role)}
                  className="[&>div]:border-x-0 [&>div]:border-t-0"
                />
              )}

              <div className="p-6 sm:p-8 lg:p-10">
                <header>
                  <p className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                    {t('pages.appointment.clinics.option', { n: String(index + 1) })}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-heritage-900 sm:text-[1.75rem]">
                    {nt(clinic.role)}
                  </h3>
                  <p className="mt-2 font-mono text-sm text-heritage-700">
                    {clinic.address.street}, {clinic.address.city}
                  </p>
                </header>

                <p className="mt-5 text-base leading-relaxed text-clinical-600">
                  {nt(clinic.description)}
                </p>

                {noteKey && (
                  <p className="mt-4 border-l-2 border-heritage-400 bg-parchment-50 py-2 pl-4 text-sm leading-relaxed text-clinical-700">
                    {t(noteKey)}
                  </p>
                )}

                {clinic.hours.note && (
                  <p className="mt-4 font-mono text-xs uppercase tracking-wider text-heritage-600">
                    {nt(clinic.hours.note)}
                  </p>
                )}

                <div className="mt-6">
                  <p className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                    {t('common.hours')}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {hoursLines.map((line) => (
                      <li key={line} className="text-sm font-medium text-heritage-900">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-parchment-200 pt-8 sm:flex-row sm:flex-wrap sm:items-center">
                  <ButtonLink
                    to={appointmentPath({ clinic: clinic.id, hash: 'booking-form' })}
                    size="lg"
                  >
                    {t('pages.locations.appointmentAt')}
                  </ButtonLink>
                  <ButtonAnchor
                    href={clinic.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                  >
                    {t('pages.appointment.clinics.openMap')}
                  </ButtonAnchor>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
