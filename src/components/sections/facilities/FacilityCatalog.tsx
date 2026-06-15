import { Link } from 'react-router-dom'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { DocPhoto } from '@/components/ui/DocPhoto'
import {
  facilities as netvetFacilities,
  getClinicById,
} from '@/data/netvet'
import type { Facility } from '@/data/netvet/types'
import { clinicPhoto, facilityCatalogPhoto, siteImages } from '@/config/images'
import { FacilityProfileLink } from '@/components/sections/facilities/FacilityDetailPanel'
import { useI18n } from '@/i18n/useI18n'

const clinicOrder = ['nogradi-17', 'nogradi-22', 'lehel-20'] as const

const clinicPhotoVariant: Record<string, 'heritage' | 'clinical'> = {
  'nogradi-17': 'heritage',
  'nogradi-22': 'clinical',
  'lehel-20': 'heritage',
}

function FacilityCatalogCard({ facility }: { facility: Facility }) {
  const { nt, facilityPath } = useI18n()
  const clinic = getClinicById(facility.clinicId)
  const thumb = facilityCatalogPhoto(facility.id, facility.clinicId)

  return (
    <article className="group ds-panel overflow-hidden transition-colors hover:border-heritage-300">
      <div className="grid sm:grid-cols-[minmax(0,11rem)_1fr]">
        {thumb && (
          <Link
            to={facilityPath(facility.slug)}
            className="relative block aspect-[4/3] overflow-hidden border-b border-parchment-200 sm:aspect-auto sm:min-h-full sm:border-b-0 sm:border-r"
            tabIndex={-1}
            aria-hidden="true"
          >
            <img
              src={thumb}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              loading="lazy"
              decoding="async"
            />
          </Link>
        )}

        <div className="p-6 sm:p-8">
          <p className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.14em] text-clinical-500">
            {clinic?.address.street}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-heritage-900">
            <Link
              to={facilityPath(facility.slug)}
              className="hover:text-heritage-700"
            >
              {nt(facility.name)}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-clinical-600">
            {nt(facility.description)}
          </p>
          {facility.features && facility.features.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {facility.features.slice(0, 4).map((feature) => (
                <li
                  key={feature.en}
                  className="border border-parchment-200 bg-white px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wider text-clinical-600"
                >
                  {nt(feature)}
                </li>
              ))}
            </ul>
          )}
          <FacilityProfileLink facility={facility} className="mt-5 inline-flex" />
        </div>
      </div>
    </article>
  )
}

export function FacilityCatalog() {
  const { t, nt, path } = useI18n()

  return (
    <>
      <Section tone="heritage" bleed className="border-b border-parchment-200">
        <div className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            aria-hidden="true"
          >
            <img
              src={siteImages.heroTexture}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <div className="container-wide relative py-section sm:py-20 lg:py-section-lg">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-heritage-600">
              {t('pages.facilities.masthead.label')}
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-clinical-700">
              {t('pages.facilities.masthead.description')}
            </p>
          </div>
        </div>
      </Section>

      <Section tone="heritage" decor="imaging-facilities">
        <SectionLabel
          label={t('pages.facilities.catalog.label')}
          title={t('pages.facilities.catalog.title')}
          description={t('pages.facilities.catalog.description')}
        />

        <div className="ds-section-body-lg space-y-20">
          {clinicOrder.map((clinicId) => {
            const items = netvetFacilities.filter((f) => f.clinicId === clinicId)
            if (items.length === 0) return null

            const clinic = getClinicById(clinicId)
            const campusPhoto = clinicPhoto(clinicId)
            if (!clinic) return null

            return (
              <section
                key={clinicId}
                id={`facility-clinic-${clinicId}`}
                className="scroll-mt-28"
              >
                {campusPhoto && (
                  <DocPhoto
                    variant={clinicPhotoVariant[clinicId] ?? 'heritage'}
                    aspect="wide"
                    src={campusPhoto}
                    alt={`${clinic.address.street}, Debrecen`}
                    label={clinic.address.street}
                    caption={nt(clinic.role)}
                    className="mb-8"
                  />
                )}

                <header className="border-l-4 border-heritage-600 bg-parchment-50 py-4 pl-6">
                  <h2 className="text-xl font-semibold text-heritage-900 sm:text-2xl">
                    {clinic.address.street}
                  </h2>
                  <p className="mt-1 text-sm text-clinical-600">{nt(clinic.role)}</p>
                </header>

                <div className="mt-8 grid gap-6">
                  {items.map((facility) => (
                    <FacilityCatalogCard key={facility.id} facility={facility} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>

        <p className="mt-12">
          <Link to={path('equipment')} className="ds-link-cta">
            {t('pages.facilities.viewEquipment')}
          </Link>
        </p>
      </Section>
    </>
  )
}
