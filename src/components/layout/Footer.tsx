import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { Logo } from './Logo'
import { siteConfig, socialLinks } from '@/config/site'
import { clinics } from '@/data/netvet'
import { organization } from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'
import { primaryNavItems } from '@/config/navigation'

export function Footer() {
  const { t, path, nt } = useI18n()
  const year = new Date().getFullYear()

  const hoursLine = [
    `${t('openingHours.weekdays')}: ${t('openingHours.weekdaysHours')}`,
    `${t('openingHours.saturday')}: ${t('openingHours.saturdayHours')}`,
    `${t('openingHours.sunday')}: ${t('openingHours.closed')}`,
  ].join(' · ')

  return (
    <footer className="border-t border-heritage-800 bg-heritage-900 text-parchment-200">
      <Container className="grid gap-12 py-14 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-16">
        <div>
          <Logo invert />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-parchment-300">
            {nt(organization.description)}
          </p>
          <p className="mt-4 font-mono text-xs text-parchment-400">
            {t('common.est')} {organization.foundedYear} · {organization.yearsOfService}{' '}
            {t('common.years')}
          </p>
          <ul className="mt-5 flex gap-3">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-parchment-400 transition-colors hover:text-parchment-100"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label={t('layout.footer.navigate')}>
          <h3 className="font-mono text-xs uppercase tracking-wider text-parchment-400">
            {t('layout.footer.navigate')}
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {primaryNavItems.map(({ routeId, labelKey }) => (
              <li key={routeId}>
                <Link
                  to={path(routeId)}
                  className="transition-colors hover:text-parchment-50"
                >
                  {t(labelKey)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to={path('appointment')}
                className="transition-colors hover:text-parchment-50"
              >
                {t('common.requestAppointment')}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-parchment-400">
            {t('layout.footer.clinics')}
          </h3>
          <ul className="mt-4 space-y-6 text-sm">
            {clinics.map((clinic) => (
              <li key={clinic.id}>
                <Link
                  to={`${path('locations')}#${clinic.id}`}
                  className="font-semibold text-parchment-100 transition-colors hover:text-white"
                >
                  {clinic.address.street}
                </Link>
                <p className="mt-0.5 text-parchment-400">{nt(clinic.role)}</p>
                <a
                  href={clinic.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-xs text-parchment-300 underline-offset-2 hover:underline"
                >
                  {t('common.map')}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-heritage-800">
        <Container className="grid gap-6 py-8 sm:grid-cols-2">
          <div className="text-sm text-parchment-400">
            <p>
              <a
                href={siteConfig.phoneHref}
                className="font-medium text-parchment-200 hover:text-white"
              >
                {siteConfig.phone}
              </a>
            </p>
            <p className="mt-1">
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-parchment-200"
              >
                {siteConfig.email}
              </a>
            </p>
            <p className="mt-3 font-mono text-xs">{hoursLine}</p>
          </div>
          <div className="text-sm text-parchment-400 sm:text-right">
            <p>
              {t('layout.footer.onCall')}{' '}
              <a
                href={siteConfig.emergencyPhoneHref}
                className="font-semibold text-parchment-100"
              >
                {siteConfig.emergencyPhone}
              </a>
            </p>
            <p className="mt-4 text-xs">
              © {year} {siteConfig.name}. {t('layout.footer.copyright')}
            </p>
          </div>
        </Container>
      </div>
    </footer>
  )
}
