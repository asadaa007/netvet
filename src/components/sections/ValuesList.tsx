import { useI18n } from '@/i18n/useI18n'

const valueKeys = ['v1', 'v2', 'v3', 'v4'] as const

export function ValuesList() {
  const { t } = useI18n()

  return (
    <ol className="space-y-0 border border-parchment-200">
      {valueKeys.map((key, index) => (
        <li
          key={key}
          className="grid gap-4 border-b border-parchment-200 px-6 py-8 last:border-b-0 sm:grid-cols-[4rem_1fr] sm:gap-8 sm:px-8"
        >
          <span className="font-display text-3xl font-semibold text-heritage-800/30">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="text-lg font-semibold text-heritage-900">
              {t(`sections.values.${key}.title`)}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-clinical-600">
              {t(`sections.values.${key}.description`)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}
