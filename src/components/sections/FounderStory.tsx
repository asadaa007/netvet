import { Link } from 'react-router-dom'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { ButtonLink } from '@/components/ui/Button'
import { siteImages } from '@/config/images'
import { useI18n } from '@/i18n/useI18n'

export function FounderStory() {
  const { t, path } = useI18n()

  return (
    <Section tone="heritage" decor="founder">
      <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <DocPhoto
          variant="heritage"
          aspect="portrait"
          src={siteImages.founder}
          alt={t('sections.founderStory.photoAlt')}
          label={t('sections.founderStory.familyLegacy')}
          caption={t('sections.founderStory.caption')}
          className="mx-auto w-full max-w-md lg:mx-0"
        />

        <div>
          <SectionLabel
            label={t('sections.founderStory.label')}
            title={t('sections.founderStory.title')}
            description={t('sections.founderStory.description')}
          />

          <div className="mt-8 space-y-5 text-base leading-relaxed text-clinical-700">
            <p>{t('sections.founderStory.p1')}</p>
            <p>{t('sections.founderStory.p2')}</p>
          </div>

          <blockquote className="mt-10 border-l-2 border-heritage-600 pl-6">
            <p className="font-display text-xl italic leading-relaxed text-heritage-900 sm:text-2xl">
              {t('sections.founderStory.quote')}
            </p>
            <footer className="mt-4 font-mono text-xs uppercase tracking-wider text-clinical-500">
              {t('sections.founderStory.quoteFooter')}
            </footer>
          </blockquote>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <ButtonLink to={path('about')} variant="outline">
              {t('common.readOurStory')}
            </ButtonLink>
            <Link
              to={path('team')}
              className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
            >
              {t('common.meetVets')}
            </Link>
          </div>
        </div>
      </div>
    </Section>
  )
}
