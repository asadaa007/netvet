import { Link } from 'react-router-dom'
import { mobileNavSections } from '@/config/navigation'
import { useI18n } from '@/i18n/useI18n'

type MobileNavMenuProps = {
  onNavigate: () => void
}

export function MobileNavMenu({ onNavigate }: MobileNavMenuProps) {
  const { t, path } = useI18n()

  return (
    <div className="flex flex-col gap-6 py-4">
      {mobileNavSections.map((section) => (
        <section key={section.labelKey}>
          <h2 className="px-4 font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
            {t(section.labelKey)}
          </h2>
          <ul className="mt-1">
            {section.items.map((item) => (
              <li key={item.routeId}>
                <Link
                  to={path(item.routeId)}
                  onClick={onNavigate}
                  className="block px-4 py-2.5 text-base font-medium text-clinical-700 transition-colors hover:bg-parchment-100 hover:text-heritage-800"
                >
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section>
        <h2 className="px-4 font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
          {t('nav.mega.contact.label')}
        </h2>
        <ul className="mt-1">
          <li>
            <Link
              to={path('contact')}
              onClick={onNavigate}
              className="block px-4 py-2.5 text-base font-medium text-clinical-700 transition-colors hover:bg-parchment-100 hover:text-heritage-800"
            >
              {t('nav.contact')}
            </Link>
          </li>
        </ul>
      </section>
    </div>
  )
}
