import { Link } from 'react-router-dom'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { siteImages } from '@/config/images'
import { equipment, facilities, getClinicById } from '@/data/netvet'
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

export function ImagingShowcase() {
  const { t, nt, servicePath } = useI18n()
  const ct = equipment.find((e) => e.id === 'ct')
  const otherEquipment = equipment.filter((e) => e.id !== 'ct')

  const specLines = (equipmentId: string) =>
    (equipmentSpecKeys[equipmentId] ?? []).map((key) => t(key))

  return (
    <>
      <Section tone="clinical" bleed decor="imaging-ct">
        <div className="container-wide">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <DocPhoto
              variant="clinical"
              aspect="landscape"
              src={siteImages.ct}
              alt={t('sections.imagingShowcase.ct.photoAlt')}
              label={t('sections.imagingShowcase.ct.photoLabel')}
              caption={t('sections.imagingShowcase.ct.photoCaption')}
              className="lg:order-2"
            />

            <div className="lg:order-1">
              <SectionLabel
                label={t('sections.imagingShowcase.ct.label')}
                title={t('sections.imagingShowcase.ct.title')}
                description={t('sections.imagingShowcase.ct.description')}
              />

              {ct && (
                <div className="mt-10 space-y-6">
                  <p className="text-lg leading-relaxed text-clinical-700">
                    {nt(ct.description)}
                  </p>
                  <ul className="space-y-3 border-t border-clinical-200 pt-6">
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

              <Link
                to={servicePath('kepalkoto-diagnosztika')}
                className="mt-8 inline-flex text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
              >
                {t('sections.imagingShowcase.ct.imagingServicesLink')}
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="dark" decor="imaging-equipment">
        <SectionLabel
          label={t('sections.imagingShowcase.equipment.label')}
          title={t('sections.imagingShowcase.equipment.title')}
          description={t('sections.imagingShowcase.equipment.description')}
          invert
        />

        <div className="mt-14 space-y-0 border border-white/10">
          {otherEquipment.map((item) => (
            <article
              key={item.id}
              className="grid gap-4 border-b border-white/10 px-6 py-6 last:border-b-0 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-8 sm:px-8"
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
      </Section>

      <Section tone="default" decor="imaging-facilities">
        <SectionLabel
          label={t('sections.imagingShowcase.facilities.label')}
          title={t('sections.imagingShowcase.facilities.title')}
          description={t('sections.imagingShowcase.facilities.description')}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {facilities.map((facility) => {
            const clinic = getClinicById(facility.clinicId)
            return (
              <article
                key={facility.id}
                className="ds-panel p-6 sm:p-8"
              >
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                  {clinic?.address.street}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-heritage-900">
                  {nt(facility.name)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-clinical-600">
                  {nt(facility.description)}
                </p>
                <ul className="mt-6 space-y-2 border-t border-parchment-200 pt-6">
                  {(facility.features ?? []).map((feature) => (
                    <li
                      key={feature.en}
                      className="text-sm text-clinical-700 before:mr-2 before:text-heritage-600 before:content-['—']"
                    >
                      {nt(feature)}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </Section>
    </>
  )
}
