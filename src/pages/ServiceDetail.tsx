import { Link, useParams } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { Section } from '@/components/ui/Section'
import { ServiceDetailPanel } from '@/components/sections/services/ServiceDetailPanel'
import { getServiceBySlug } from '@/data/netvet'
import { breadcrumbSchema, veterinaryServiceSchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { t, nt, path, servicePath } = useI18n()

  const service = slug ? getServiceBySlug(slug) : undefined

  if (!service) {
    return (
      <>
        <Seo
          title={t('pages.serviceDetail.notFound.seo.title')}
          description={t('pages.serviceDetail.notFound.seo.description')}
        />
        <PageMasthead
          label={t('nav.services')}
          title={t('pages.serviceDetail.notFound.title')}
          description={t('pages.serviceDetail.notFound.body')}
          breadcrumbs={[
            { label: t('nav.home'), href: path('home') },
            { label: t('nav.services'), href: path('services') },
          ]}
        />
        <Section tone="default">
          <Link
            to={path('services')}
            className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
          >
            {t('pages.serviceDetail.backToServices')}
          </Link>
        </Section>
      </>
    )
  }

  const detailPath = servicePath(service.slug)
  const description = nt(service.description ?? service.summary)

  return (
    <>
      <Seo
        title={nt(service.name)}
        description={nt(service.summary)}
        canonicalPath={detailPath}
        jsonLd={[
          breadcrumbSchema([
            { name: t('nav.home'), path: path('home') },
            { name: t('nav.services'), path: path('services') },
            { name: nt(service.name), path: detailPath },
          ]),
          veterinaryServiceSchema({
            name: nt(service.name),
            description,
            path: detailPath,
            category: service.category,
          }),
        ]}
      />
      <PageMasthead
        label={t(`pages.serviceDetail.categories.${service.category}`)}
        title={nt(service.name)}
        description={nt(service.summary)}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('nav.services'), href: path('services') },
          { label: nt(service.name) },
        ]}
        tone="clinical"
      />
      <ServiceDetailPanel service={service} />
    </>
  )
}
