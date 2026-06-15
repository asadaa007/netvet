import { Link } from 'react-router-dom'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { equipment as netvetEquipment, getClinicById } from '@/data/netvet'
import type { Equipment, EquipmentCategory } from '@/data/netvet/types'
import { equipmentCatalogPhoto, siteImages } from '@/config/images'
import { EquipmentProfileLink } from '@/components/sections/equipment/EquipmentDetailPanel'
import { useI18n } from '@/i18n/useI18n'
import { cn } from '@/lib/utils'

const categoryOrder: EquipmentCategory[] = ['imaging', 'diagnostic', 'dental', 'surgical']

const categoryAccent: Record<EquipmentCategory, string> = {
  imaging: 'border-heritage-600 bg-clinical-50/80',
  diagnostic: 'border-clinical-600 bg-parchment-50',
  dental: 'border-heritage-500 bg-parchment-100/60',
  surgical: 'border-heritage-700 bg-parchment-50',
}

function clinicLabel(clinicIds: string[]): string {
  return clinicIds
    .map((id) => getClinicById(id)?.address.street ?? id)
    .join(' · ')
}

function EquipmentCatalogCard({ item }: { item: Equipment }) {
  const { t, nt, equipmentPath } = useI18n()
  const photo = equipmentCatalogPhoto(item.id, item.clinicIds)
  const category = t(`pages.equipment.detail.categories.${item.category}`)

  return (
    <article className="group ds-panel overflow-hidden transition-colors hover:border-heritage-300">
      {photo && (
        <Link
          to={equipmentPath(item.slug)}
          className="relative block aspect-[5/2] overflow-hidden border-b border-parchment-200 sm:aspect-[2/1]"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img
            src={photo}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-clinical-950/55 via-clinical-950/10 to-transparent" />
          <span className="absolute bottom-3 left-4 font-mono text-[0.65rem] font-medium uppercase tracking-[0.14em] text-parchment-100">
            {category}
          </span>
        </Link>
      )}

      <div className="p-6 sm:p-8">
        {!photo && (
          <p className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.14em] text-heritage-600">
            {category}
          </p>
        )}
        <h3
          className={cn(
            'text-lg font-semibold text-heritage-900',
            photo ? 'mt-0' : 'mt-2',
          )}
        >
          <Link
            to={equipmentPath(item.slug)}
            className="hover:text-heritage-700"
          >
            {nt(item.name)}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-clinical-600">
          {nt(item.description)}
        </p>
        <p className="mt-4 font-mono text-xs text-clinical-500">
          {clinicLabel(item.clinicIds)}
        </p>
        <EquipmentProfileLink item={item} className="mt-5 inline-flex" />
      </div>
    </article>
  )
}

export function EquipmentCatalog() {
  const { t, nt, path, equipmentPath } = useI18n()
  const ct = netvetEquipment.find((item) => item.id === 'ct')

  return (
    <>
      {ct && (
        <Section tone="clinical" bleed className="border-b border-clinical-200">
          <div className="container-wide">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
              <div className="py-section sm:py-20 lg:py-section-lg lg:pr-8">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-heritage-600">
                  {t('pages.equipment.detail.categories.imaging')}
                </p>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.12] text-heritage-900 sm:text-4xl">
                  {nt(ct.name)}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-clinical-700 sm:text-lg">
                  {nt(ct.description)}
                </p>
                <p className="mt-4 font-mono text-xs text-clinical-500">
                  {clinicLabel(ct.clinicIds)}
                </p>
                <Link
                  to={equipmentPath(ct.slug)}
                  className="ds-link-cta mt-8 inline-flex"
                >
                  {t('pages.equipment.viewEquipment')}
                </Link>
              </div>

              <DocPhoto
                variant="clinical"
                aspect="hero"
                src={siteImages.ct}
                alt={nt(ct.name)}
                label={t('pages.equipment.detail.categories.imaging')}
                caption={nt(ct.description)}
                className="lg:-mr-6 xl:-mr-8"
              />
            </div>
          </div>
        </Section>
      )}

      <Section tone="clinical" decor="imaging-equipment">
        <SectionLabel
          label={t('pages.equipment.catalog.label')}
          title={t('pages.equipment.catalog.title')}
          description={t('pages.equipment.catalog.description')}
        />

        <div className="ds-section-body-lg space-y-20">
          {categoryOrder.map((category) => {
            const items = netvetEquipment.filter((item) => item.category === category)
            if (items.length === 0) return null

            return (
              <section
                key={category}
                id={`equipment-${category}`}
                className="scroll-mt-28"
              >
                <header
                  className={cn(
                    'border-l-4 py-5 pl-6 pr-4 sm:flex sm:items-end sm:justify-between sm:py-6',
                    categoryAccent[category],
                  )}
                >
                  <div>
                    <h2 className="text-2xl font-semibold text-heritage-900 sm:text-[1.75rem]">
                      {t(`pages.equipment.detail.categories.${category}`)}
                    </h2>
                  </div>
                </header>

                <div className="mt-8 grid gap-6 lg:grid-cols-2">
                  {items.map((item) => (
                    <EquipmentCatalogCard key={item.id} item={item} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>

        <p className="mt-12">
          <Link
            to={path('facilities')}
            className="ds-link-cta"
          >
            {t('pages.equipment.viewFacilities')}
          </Link>
        </p>
      </Section>
    </>
  )
}
