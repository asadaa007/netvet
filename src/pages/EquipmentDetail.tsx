import { Link, useParams } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { Section } from '@/components/ui/Section'
import { EquipmentDetailPanel } from '@/components/sections/equipment/EquipmentDetailPanel'
import { getEquipmentBySlug } from '@/data/netvet'
import { breadcrumbSchema, medicalEquipmentSchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

export default function EquipmentDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { t, nt, path, equipmentPath } = useI18n()

  const item = slug ? getEquipmentBySlug(slug) : undefined

  if (!item) {
    return (
      <>
        <Seo
          title={t('pages.equipment.detail.notFound.seo.title')}
          description={t('pages.equipment.detail.notFound.seo.description')}
        />
        <PageMasthead
          label={t('pages.equipment.masthead.label')}
          title={t('pages.equipment.detail.notFound.title')}
          description={t('pages.equipment.detail.notFound.body')}
          breadcrumbs={[
            { label: t('nav.home'), href: path('home') },
            { label: t('pages.equipment.masthead.label'), href: path('equipment') },
          ]}
        />
        <Section tone="default">
          <Link
            to={path('equipment')}
            className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
          >
            {t('pages.equipment.backToEquipment')}
          </Link>
        </Section>
      </>
    )
  }

  const detailPath = equipmentPath(item.slug)

  return (
    <>
      <Seo
        title={nt(item.name)}
        description={nt(item.description)}
        canonicalPath={detailPath}
        jsonLd={[
          breadcrumbSchema([
            { name: t('nav.home'), path: path('home') },
            { name: t('pages.equipment.masthead.label'), path: path('equipment') },
            { name: nt(item.name), path: detailPath },
          ]),
          medicalEquipmentSchema({
            name: nt(item.name),
            description: nt(item.description),
            path: detailPath,
          }),
        ]}
      />
      <PageMasthead
        label={t(`pages.equipment.detail.categories.${item.category}`)}
        title={nt(item.name)}
        description={nt(item.description)}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('pages.equipment.masthead.label'), href: path('equipment') },
          { label: nt(item.name) },
        ]}
        tone="clinical"
      />
      <EquipmentDetailPanel item={item} />
    </>
  )
}
