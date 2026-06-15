import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { TimelineVertical } from '@/components/sections/TimelineVertical'
import { ValuesList } from '@/components/sections/ValuesList'
import { ClinicRegistry } from '@/components/sections/ClinicRegistry'
import { breadcrumbSchema } from '@/lib/structuredData'
import { siteImages } from '@/config/images'
import { organization } from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'

export default function About() {
  const { t, path } = useI18n()

  return (
    <>
      <Seo
        title={t('pages.about.seo.title')}
        description={t('pages.about.seo.description')}
        jsonLd={breadcrumbSchema([
          { name: t('nav.home'), path: path('home') },
          { name: t('nav.about'), path: path('about') },
        ])}
      />
      <PageMasthead
        label={t('pages.about.masthead.label')}
        title={t('pages.about.masthead.title')}
        description={t('pages.about.masthead.description')}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('nav.about') },
        ]}
        tone="heritage"
      />

      <Section tone="default">
        <div className="ds-content-detail">
          <p className="text-lg leading-relaxed text-clinical-700">
            {t('pages.about.intro.p1')}
          </p>
          <p className="mt-5 text-lg leading-relaxed text-clinical-700">
            {t('pages.about.intro.p2')}
          </p>
          <p className="mt-5 text-lg leading-relaxed text-clinical-700">
            {t('pages.about.intro.p3')}
          </p>
        </div>
      </Section>

      <Section tone="heritage">
        <SectionLabel
          label={t('pages.about.timeline.label')}
          title={t('pages.about.timeline.title')}
          description={t('pages.about.timeline.description')}
        />
        <div className="mt-14">
          <TimelineVertical />
        </div>
      </Section>

      <Section tone="default">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <DocPhoto
            variant="heritage"
            aspect="portrait"
            src={siteImages.founder}
            alt={t('pages.about.founder.photoAlt')}
            label={t('pages.about.founder.inMemoriam')}
            caption={t('pages.about.founder.caption')}
          />
          <div>
            <SectionLabel
              label={t('pages.about.founder.label')}
              title={t('pages.about.founder.title')}
              description={t('pages.about.founder.description')}
            />
            <p className="mt-6 text-base leading-relaxed text-clinical-700">
              {t('pages.about.founder.bio')}
            </p>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <blockquote className="mx-auto max-w-3xl text-center">
          <p className="font-display text-2xl italic leading-relaxed text-heritage-900 sm:text-3xl">
            {t('pages.about.mission.quote')}
          </p>
          <footer className="mt-6 font-mono text-xs uppercase tracking-wider text-clinical-500">
            {t('pages.about.mission.footer')}
          </footer>
        </blockquote>
      </Section>

      <Section tone="default">
        <SectionLabel
          label={t('pages.about.values.label')}
          title={t('pages.about.values.title')}
        />
        <div className="mt-10">
          <ValuesList />
        </div>
      </Section>

      <Section tone="clinical">
        <SectionLabel
          label={t('pages.about.clinics.label')}
          title={t('pages.about.clinics.title')}
          description={t('pages.about.clinics.description')}
        />
        <div className="mt-12">
          <ClinicRegistry />
        </div>
      </Section>

      <Section tone="default" className="pb-8">
        <p className="text-center font-mono text-xs text-clinical-400">
          {organization.brandName} · {t('common.est')} {organization.foundedYear} ·{' '}
          {organization.city}, {organization.country}
        </p>
      </Section>
    </>
  )
}
