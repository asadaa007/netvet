import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { PetVectorBackground } from '@/components/ui/PetVectorBackground'
import { timelineEventOrder, timelineYears } from '@/lib/timeline'
import { useI18n } from '@/i18n/useI18n'

export function TimelineSpine() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const { t, path } = useI18n()

  return (
    <section className="section-padding relative overflow-hidden bg-parchment-100" aria-label={t('sections.timelineSpine.ariaLabel')}>
      <PetVectorBackground variant="timeline" tone="light" />
      <Container className="relative z-10">
        <SectionLabel
          label={t('sections.timelineSpine.label')}
          title={t('sections.timelineSpine.title')}
          description={t('sections.timelineSpine.description')}
        />

        <div className="relative mt-14">
          <div
            className="pointer-events-none absolute left-0 right-0 top-[2.75rem] hidden h-px bg-parchment-300 lg:block"
            aria-hidden="true"
          />

          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:pb-0"
          >
            {timelineEventOrder.map((key) => (
              <article
                key={key}
                className="relative min-w-[260px] shrink-0 snap-start lg:min-w-0"
              >
                <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-0">
                  <span
                    className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-heritage-600 bg-parchment-100 lg:mb-6"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-heritage-600" />
                  </span>
                  <p className="font-display text-3xl font-semibold text-heritage-800/30 lg:text-4xl">
                    {key === 'today' ? t('common.today') : timelineYears[key]}
                  </p>
                </div>
                <h3 className="mt-4 text-base font-semibold text-heritage-900">
                  {t(`timeline.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-clinical-600">
                  {t(`timeline.${key}.description`)}
                </p>
              </article>
            ))}
          </div>
        </div>

        <p className="mt-10 text-sm">
          <Link
            to={path('about')}
            className="font-semibold text-heritage-700 underline-offset-4 hover:underline"
          >
            {t('common.readFullStory')}
          </Link>
        </p>
      </Container>
    </section>
  )
}
