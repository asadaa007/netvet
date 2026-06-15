import { Link, useParams } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { Section } from '@/components/ui/Section'
import { FacilityDetailPanel } from '@/components/sections/facilities/FacilityDetailPanel'
import { getFacilityBySlug } from '@/data/netvet'
import { clinicPhoto } from '@/config/images'
import { siteConfig } from '@/config/site'
import { breadcrumbSchema, facilitySchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

export default function FacilityDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { t, nt, path, facilityPath } = useI18n()

  const facility = slug ? getFacilityBySlug(slug) : undefined

  if (!facility) {
    return (
      <>
        <Seo
          title={t('pages.facilities.detail.notFound.seo.title')}
          description={t('pages.facilities.detail.notFound.seo.description')}
        />
        <PageMasthead
          label={t('pages.facilities.masthead.label')}
          title={t('pages.facilities.detail.notFound.title')}
          description={t('pages.facilities.detail.notFound.body')}
          breadcrumbs={[
            { label: t('nav.home'), href: path('home') },
            { label: t('pages.facilities.masthead.label'), href: path('facilities') },
          ]}
        />
        <Section tone="default">
          <Link
            to={path('facilities')}
            className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
          >
            {t('pages.facilities.backToFacilities')}
          </Link>
        </Section>
      </>
    )
  }

  const detailPath = facilityPath(facility.slug)
  const photo = clinicPhoto(facility.clinicId)

  return (
    <>
      <Seo
        title={nt(facility.name)}
        description={nt(facility.description)}
        canonicalPath={detailPath}
        image={photo ? `${siteConfig.url}${photo}` : undefined}
        jsonLd={[
          breadcrumbSchema([
            { name: t('nav.home'), path: path('home') },
            { name: t('pages.facilities.masthead.label'), path: path('facilities') },
            { name: nt(facility.name), path: detailPath },
          ]),
          facilitySchema({
            name: nt(facility.name),
            description: nt(facility.description),
            path: detailPath,
            image: photo,
          }),
        ]}
      />
      <PageMasthead
        label={t('pages.facilities.masthead.label')}
        title={nt(facility.name)}
        description={nt(facility.description)}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('pages.facilities.masthead.label'), href: path('facilities') },
          { label: nt(facility.name) },
        ]}
        tone="heritage"
      />
      <FacilityDetailPanel facility={facility} />
    </>
  )
}
