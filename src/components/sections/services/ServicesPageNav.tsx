import { useI18n } from '@/i18n/useI18n'

type ServicesPageNavProps = {
  className?: string
}

const links = [
  { href: '#specialty', labelKey: 'pages.services.nav.specialty' },
  { href: '#clinics', labelKey: 'pages.services.nav.clinics' },
  { href: '#doctors', labelKey: 'pages.services.nav.doctors' },
  { href: '#equipment', labelKey: 'pages.services.nav.equipment' },
] as const

/** In-page anchors — specialty → clinic → doctor → equipment. */
export function ServicesPageNav({ className }: ServicesPageNavProps) {
  const { t } = useI18n()

  return (
    <nav aria-label={t('pages.services.masthead.label')} className={className}>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs">
        {links.map((link, index) => (
          <li key={link.href} className="flex items-center gap-4">
            {index > 0 && (
              <span className="text-clinical-300" aria-hidden="true">
                /
              </span>
            )}
            <a
              href={link.href}
              className="text-heritage-700 underline-offset-4 hover:underline"
            >
              {t(link.labelKey)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
