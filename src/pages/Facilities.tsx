import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { FacilityCatalog } from '@/components/sections/facilities/FacilityCatalog'
import { getClinicById } from '@/data/netvet'
import { breadcrumbSchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

const clinicAnchors = ['nogradi-17', 'nogradi-22', 'lehel-20'] as const

export default function Facilities() {
  const { t, path } = useI18n()

  return (
    <>
      <Seo
        title={t('pages.facilities.seo.title')}
        description={t('pages.facilities.seo.description')}
        jsonLd={breadcrumbSchema([
          { name: t('nav.home'), path: path('home') },
          { name: t('pages.facilities.seo.title'), path: path('facilities') },
        ])}
      />
      <PageMasthead
        label={t('pages.facilities.masthead.label')}
        title={t('pages.facilities.masthead.title')}
        description={t('pages.facilities.masthead.description')}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('pages.facilities.masthead.label') },
        ]}
        tone="heritage"
      >
        <nav
          className="flex flex-wrap gap-2"
          aria-label={t('pages.facilities.catalog.label')}
        >
          {clinicAnchors.map((clinicId) => {
            const clinic = getClinicById(clinicId)
            if (!clinic) return null
            return (
              <a
                key={clinicId}
                href={`#facility-clinic-${clinicId}`}
                className="ds-filter-chip ds-filter-chip-inactive"
              >
                {clinic.address.street}
              </a>
            )
          })}
        </nav>
      </PageMasthead>
      <FacilityCatalog />
    </>
  )
}
