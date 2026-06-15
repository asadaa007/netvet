import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { ButtonLink } from '@/components/ui/Button'
import { ServicesPageNav } from '@/components/sections/services/ServicesPageNav'
import { ServicesSpecialtyCatalog } from '@/components/sections/services/ServicesSpecialtyCatalog'
import { ServicesClinicCatalog } from '@/components/sections/services/ServicesClinicCatalog'
import { ServicesDoctorDirectory } from '@/components/sections/services/ServicesDoctorDirectory'
import { ServicesDiagnosticsPanel } from '@/components/sections/services/ServicesDiagnosticsPanel'
import { ServicesInstitutionalFooter } from '@/components/sections/services/ServicesInstitutionalFooter'
import { breadcrumbSchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

export default function Services() {
  const { t, path } = useI18n()

  return (
    <>
      <Seo
        title={t('pages.services.seo.title')}
        description={t('pages.services.seo.description')}
        jsonLd={breadcrumbSchema([
          { name: t('nav.home'), path: path('home') },
          { name: t('nav.services'), path: path('services') },
        ])}
      />
      <PageMasthead
        label={t('pages.services.masthead.label')}
        title={t('pages.services.masthead.title')}
        description={t('pages.services.masthead.description')}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('nav.services') },
        ]}
        tone="clinical"
      >
        <ServicesPageNav />
        <ButtonLink to={path('appointment')} size="lg" className="mt-6">
          {t('common.requestAppointment')}
        </ButtonLink>
      </PageMasthead>

      <ServicesSpecialtyCatalog />
      <ServicesClinicCatalog />
      <ServicesDoctorDirectory />
      <ServicesDiagnosticsPanel />
      <ServicesInstitutionalFooter />
    </>
  )
}
