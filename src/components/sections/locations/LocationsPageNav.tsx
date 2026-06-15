import { clinics } from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'

type LocationsPageNavProps = {
  className?: string
}

/** In-page anchors — one link per clinic. */
export function LocationsPageNav({ className }: LocationsPageNavProps) {
  const { t, nt } = useI18n()

  return (
    <nav aria-label={t('pages.locations.masthead.label')} className={className}>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs">
        {clinics.map((clinic, index) => (
          <li key={clinic.id} className="flex items-center gap-4">
            {index > 0 && (
              <span className="text-clinical-300" aria-hidden="true">
                /
              </span>
            )}
            <a
              href={`#${clinic.id}`}
              className="text-heritage-700 underline-offset-4 hover:underline"
            >
              {clinic.address.street}
              <span className="sr-only"> — {nt(clinic.role)}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
