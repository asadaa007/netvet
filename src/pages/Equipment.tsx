import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { EquipmentCatalog } from '@/components/sections/equipment/EquipmentCatalog'
import { equipment as netvetEquipment } from '@/data/netvet'
import { breadcrumbSchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

const categoryOrder = ['imaging', 'diagnostic', 'dental', 'surgical'] as const

export default function Equipment() {
  const { t, path } = useI18n()

  return (
    <>
      <Seo
        title={t('pages.equipment.seo.title')}
        description={t('pages.equipment.seo.description')}
        jsonLd={breadcrumbSchema([
          { name: t('nav.home'), path: path('home') },
          { name: t('pages.equipment.seo.title'), path: path('equipment') },
        ])}
      />
      <PageMasthead
        label={t('pages.equipment.masthead.label')}
        title={t('pages.equipment.masthead.title')}
        description={t('pages.equipment.masthead.description')}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('pages.equipment.masthead.label') },
        ]}
        tone="clinical"
      >
        <nav
          className="flex flex-wrap gap-2"
          aria-label={t('pages.equipment.catalog.label')}
        >
          {categoryOrder
            .filter((category) =>
              netvetEquipment.some((item) => item.category === category),
            )
            .map((category) => (
            <a
              key={category}
              href={`#equipment-${category}`}
              className="ds-filter-chip ds-filter-chip-inactive"
            >
              {t(`pages.equipment.detail.categories.${category}`)}
            </a>
          ))}
        </nav>
      </PageMasthead>
      <EquipmentCatalog />
    </>
  )
}
