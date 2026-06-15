import { timelineEventOrder, timelineYears } from '@/lib/timeline'
import { useI18n } from '@/i18n/useI18n'

export function TimelineVertical() {
  const { t } = useI18n()

  return (
    <ol className="relative space-y-0 border-l border-parchment-300 pl-8">
      {timelineEventOrder.map((key, index) => (
        <li
          key={key}
          className={`relative pb-12 ${index === timelineEventOrder.length - 1 ? 'pb-0' : ''}`}
        >
          <span
            className="absolute -left-[2.125rem] flex h-4 w-4 items-center justify-center rounded-full border-2 border-heritage-600 bg-parchment-50"
            aria-hidden="true"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-heritage-600" />
          </span>
          <p className="font-display text-2xl font-semibold text-heritage-800/40">
            {key === 'today' ? t('common.today') : timelineYears[key]}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-heritage-900">
            {t(`timeline.${key}.title`)}
          </h3>
          <p className="mt-2 max-w-prose text-sm leading-relaxed text-clinical-600">
            {t(`timeline.${key}.description`)}
          </p>
        </li>
      ))}
    </ol>
  )
}
