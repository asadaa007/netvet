import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import {
  ClinicDetailPanel,
  LocationsEmergencyNote,
} from '@/components/sections/locations/ClinicDetailPanel'
import { LocationsPageNav } from '@/components/sections/locations/LocationsPageNav'
import { EmergencyStrip } from '@/components/sections/EmergencyStrip'
import { clinics } from '@/data/netvet'
import { breadcrumbSchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

export default function Locations() {
  const { t, path } = useI18n()

  return (
    <>
      <Seo
        title={t('pages.locations.seo.title')}
        description={t('pages.locations.seo.description')}
        jsonLd={breadcrumbSchema([
          { name: t('nav.home'), path: path('home') },
          { name: t('nav.locations'), path: path('locations') },
        ])}
      />
      <PageMasthead
        label={t('pages.locations.masthead.label')}
        title={t('pages.locations.masthead.title')}
        description={t('pages.locations.masthead.description')}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('nav.locations') },
        ]}
        tone="heritage"
      >
        <LocationsPageNav />
      </PageMasthead>

      <Section tone="default">
        <EmergencyStrip />

        <SectionLabel
          className="mt-12"
          label={t('pages.locations.catalog.label')}
          title={t('pages.locations.catalog.title')}
          description={t('pages.locations.catalog.description')}
        />

        <div className="mt-14 space-y-0 border border-parchment-200">
          {clinics.map((clinic, index) => (
            <ClinicDetailPanel
              key={clinic.id}
              clinic={clinic}
              variant="full"
              index={index}
              className="px-6 sm:px-8 lg:px-10"
            />
          ))}
          <LocationsEmergencyNote />
        </div>
      </Section>
    </>
  )
}
