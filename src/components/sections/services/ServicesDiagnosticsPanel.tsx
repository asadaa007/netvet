import { Link } from 'react-router-dom'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { siteImages } from '@/config/images'
import { equipment, getClinicById } from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'

const equipmentSpecKeys: Record<string, string[]> = {
  ct: [
    'sections.imagingShowcase.specs.ct.s1',
    'sections.imagingShowcase.specs.ct.s2',
    'sections.imagingShowcase.specs.ct.s3',
  ],
  ultrasound: [
    'sections.imagingShowcase.specs.ultrasound.s1',
    'sections.imagingShowcase.specs.ultrasound.s2',
    'sections.imagingShowcase.specs.ultrasound.s3',
  ],
  xray: [
    'sections.imagingShowcase.specs.xray.s1',
    'sections.imagingShowcase.specs.xray.s2',
  ],
  'dental-xray': [
    'sections.imagingShowcase.specs.dental-xray.s1',
    'sections.imagingShowcase.specs.dental-xray.s2',
  ],
  'ophthalmic-instruments': [
    'sections.imagingShowcase.specs.ophthalmic-instruments.s1',
    'sections.imagingShowcase.specs.ophthalmic-instruments.s2',
  ],
}

function clinicLabel(clinicIds: string[]): string {
  return clinicIds
    .map((id) => getClinicById(id)?.address.street ?? id)
    .join(' · ')
}

export function ServicesDiagnosticsPanel() {
  const { t, nt, appointmentPath } = useI18n()
  const ct = equipment.find((e) => e.id === 'ct')
  const imagingEquipment = equipment.filter((e) => e.category === 'imaging')
  const otherEquipment = equipment.filter((e) => e.category !== 'imaging')

  const specLines = (equipmentId: string) =>
    (equipmentSpecKeys[equipmentId] ?? []).map((key) => t(key))

  return (
    <>
      <Section tone="clinical" id="equipment" className="scroll-mt-28" bleed>
        <div className="container-wide">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <SectionLabel
                label={t('pages.services.diagnostics.label')}
                title={t('pages.services.diagnostics.title')}
                description={t('pages.services.diagnostics.description')}
              />

              {ct && (
                <div className="mt-10 space-y-5">
                  <h3 className="text-xl font-semibold text-heritage-900">
                    {nt(ct.name)}
                  </h3>
                  <p className="text-base leading-relaxed text-clinical-700">
                    {nt(ct.description)}
                  </p>
                  <ul className="space-y-2 border-t border-clinical-200 pt-6">
                    {specLines('ct').map((spec) => (
                      <li
                        key={spec}
                        className="font-mono text-sm text-clinical-700"
                      >
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <DocPhoto
              variant="clinical"
              aspect="landscape"
              src={siteImages.ct}
              alt={t('sections.imagingShowcase.ct.photoAlt')}
              label={t('sections.imagingShowcase.ct.photoLabel')}
              caption={t('sections.imagingShowcase.ct.photoCaption')}
            />
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <SectionLabel
          label={t('pages.services.diagnostics.registryLabel')}
          title={t('pages.services.diagnostics.registryTitle')}
          description={t('pages.services.diagnostics.registryDescription')}
          invert
        />

        <div className="mt-12 border border-white/10">
          {imagingEquipment.map((item) => (
            <article
              key={item.id}
              className="grid gap-4 border-b border-white/10 px-6 py-6 last:border-b-0 sm:grid-cols-[1fr_auto] sm:gap-8 sm:px-8"
            >
              <div>
                <h3 className="text-lg font-semibold text-parchment-50">
                  {nt(item.name)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-clinical-300">
                  {nt(item.description)}
                </p>
                <ul className="mt-4 space-y-1">
                  {specLines(item.id).map((spec) => (
                    <li
                      key={spec}
                      className="font-mono text-xs text-clinical-400"
                    >
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="font-mono text-xs text-clinical-400 sm:text-right">
                {clinicLabel(item.clinicIds)}
              </p>
            </article>
          ))}
        </div>

        {otherEquipment.length > 0 && (
          <div className="mt-12 border border-white/10">
            {otherEquipment.map((item) => (
              <article
                key={item.id}
                className="grid gap-4 border-b border-white/10 px-6 py-5 last:border-b-0 sm:grid-cols-[1fr_auto] sm:items-center sm:px-8"
              >
                <div>
                  <h3 className="font-semibold text-parchment-50">
                    {nt(item.name)}
                  </h3>
                  <p className="mt-1 text-sm text-clinical-400">
                    {nt(item.description)}
                  </p>
                </div>
                <p className="font-mono text-xs text-clinical-500 sm:text-right">
                  {clinicLabel(item.clinicIds)}
                </p>
              </article>
            ))}
          </div>
        )}

        <p className="mt-10">
          <Link
            to={appointmentPath({ service: 'kepalkoto-diagnosztika' })}
            className="text-sm font-semibold text-parchment-200 underline-offset-4 hover:text-parchment-50 hover:underline"
          >
            {t('pages.services.booking.requestImaging')}
          </Link>
        </p>
      </Section>
    </>
  )
}
