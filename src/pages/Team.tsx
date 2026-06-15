import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { Section } from '@/components/ui/Section'
import { TeamRegistry } from '@/components/sections/TeamRegistry'
import { breadcrumbSchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

export default function Team() {
  const { t, path } = useI18n()

  return (
    <>
      <Seo
        title={t('pages.team.seo.title')}
        description={t('pages.team.seo.description')}
        jsonLd={breadcrumbSchema([
          { name: t('nav.home'), path: path('home') },
          { name: t('nav.team'), path: path('team') },
        ])}
      />
      <PageMasthead
        label={t('pages.team.masthead.label')}
        title={t('pages.team.masthead.title')}
        description={t('pages.team.masthead.description')}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('nav.team') },
        ]}
      />

      <Section tone="default">
        <TeamRegistry />
      </Section>
    </>
  )
}
