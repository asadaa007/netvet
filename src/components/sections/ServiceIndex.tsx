import { Link } from 'react-router-dom'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { services as netvetServices, getClinicById } from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'

function clinicTags(clinicIds: string[]): string {
  return clinicIds
    .map((id) => {
      const clinic = getClinicById(id)
      return clinic?.address.street ?? id
    })
    .join(', ')
}

export function ServiceIndex() {
  const { t, nt, path, servicePath } = useI18n()

  return (
    <Section tone="muted" decor="services">
      <SectionLabel
        label={t('sections.serviceIndex.label')}
        title={t('sections.serviceIndex.title')}
        description={t('sections.serviceIndex.description')}
      />

      <div className="ds-section-body ds-list">
        {netvetServices.map((service) => (
          <article
            key={service.id}
            className="grid gap-3 ds-list-row sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-8"
          >
            <div>
              <h3 className="text-base font-semibold text-heritage-900">
                {nt(service.name)}
              </h3>
              <p className="mt-1 text-sm text-clinical-600">{nt(service.summary)}</p>
            </div>
            <p className="font-mono text-xs text-clinical-500 sm:text-right">
              {clinicTags(service.clinicIds)}
            </p>
            <Link
              to={servicePath(service.slug)}
              className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline sm:text-right"
            >
              {t('common.details')}
            </Link>
          </article>
        ))}
      </div>

      <p className="mt-8">
        <Link
          to={path('services')}
          className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
        >
          {t('common.viewAllServices')}
        </Link>
      </p>
    </Section>
  )
}
