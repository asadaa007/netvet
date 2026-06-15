import { cn } from '@/lib/utils'
import { Container } from '@/components/ui/Container'
import { useI18n } from '@/i18n/useI18n'

type AppointmentPageNavProps = {
  className?: string
}

const links = [
  { href: '#clinic-selection', labelKey: 'pages.appointment.nav.clinics' },
  { href: '#specialists', labelKey: 'pages.appointment.nav.doctors' },
  { href: '#booking-form', labelKey: 'pages.appointment.nav.book' },
] as const

export function AppointmentPageNav({ className }: AppointmentPageNavProps) {
  const { t } = useI18n()

  return (
    <nav
      aria-label={t('pages.appointment.masthead.label')}
      className={cn('hairline-b bg-parchment-100', className)}
    >
      <Container>
        <div className="-mx-4 overflow-x-auto px-4 sm:-mx-6 sm:px-6">
          <ul className="flex w-max min-w-full gap-2 py-4 sm:flex-wrap sm:gap-3">
            {links.map((link) => (
              <li key={link.href} className="shrink-0">
                <a
                  href={link.href}
                  className="ds-filter-chip ds-filter-chip-inactive inline-block whitespace-nowrap"
                >
                  {t(link.labelKey)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </nav>
  )
}
