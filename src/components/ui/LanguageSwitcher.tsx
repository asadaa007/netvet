import { useI18n } from '@/i18n/useI18n'
import { cn } from '@/lib/utils'
import type { Locale } from '@/i18n/types'

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, switchLocale, t } = useI18n()

  const locales: { code: Locale; label: string }[] = [
    { code: 'hu', label: 'HU' },
    { code: 'en', label: 'EN' },
  ]

  return (
    <nav
      aria-label={t('common.language')}
      className={cn('flex items-center gap-0.5 font-mono text-xs', className)}
    >
      {locales.map(({ code, label }, index) => (
        <span key={code} className="flex items-center">
          {index > 0 && (
            <span className="mx-1 text-clinical-300" aria-hidden="true">
              |
            </span>
          )}
          <button
            type="button"
            onClick={() => switchLocale(code)}
            disabled={locale === code}
            lang={code}
            aria-current={locale === code ? 'true' : undefined}
            className={cn(
              'px-1.5 py-0.5 uppercase tracking-wider transition-colors disabled:cursor-default',
              locale === code
                ? 'font-semibold text-heritage-800'
                : 'text-clinical-400 hover:text-heritage-700',
            )}
          >
            {label}
          </button>
        </span>
      ))}
    </nav>
  )
}
