import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { X } from 'lucide-react'
import {
  getClinicById,
  getServiceBySlug,
  services as netvetServices,
} from '@/data/netvet'
import { createClinicOptions } from '@/lib/schemas'
import { useI18n } from '@/i18n/useI18n'

const validClinicIds = new Set(['nogradi-17', 'nogradi-22', 'lehel-20'])

export function AppointmentPrefillBanner() {
  const { t, nt } = useI18n()
  const [dismissed, setDismissed] = useState(false)
  const [searchParams] = useSearchParams()

  const requestedClinic = searchParams.get('clinic')
  const requestedService = searchParams.get('service')

  const clinic =
    requestedClinic && validClinicIds.has(requestedClinic)
      ? getClinicById(requestedClinic)
      : undefined

  const service =
    requestedService && netvetServices.some((s) => s.slug === requestedService)
      ? getServiceBySlug(requestedService)
      : undefined

  if (dismissed || (!clinic && !service)) {
    return null
  }

  const clinicOptions = createClinicOptions(t)
  const clinicLabel = clinic
    ? clinicOptions.find((option) => option.value === clinic.id)?.label ??
      nt(clinic.role)
    : undefined

  return (
    <div
      className="ds-panel relative mb-8 border-heritage-300 bg-parchment-50 p-6 sm:p-8"
      role="status"
    >
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="absolute right-4 top-4 p-1 text-clinical-400 transition-colors hover:text-heritage-800"
        aria-label={t('pages.gallery.close')}
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-heritage-600">
        {t('pages.appointment.form.label')}
      </p>

      <dl className="mt-4 space-y-3 pr-8">
        {clinic && clinicLabel && (
          <div>
            <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('forms.appointment.clinic')}
            </dt>
            <dd className="mt-1 text-lg font-semibold text-heritage-900">
              {clinicLabel}
            </dd>
            <dd className="mt-0.5 font-mono text-sm text-clinical-600">
              {clinic.address.street}
            </dd>
          </div>
        )}

        {service && (
          <div>
            <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('forms.appointment.service')}
            </dt>
            <dd className="mt-1 text-lg font-semibold text-heritage-900">
              {nt(service.name)}
            </dd>
          </div>
        )}
      </dl>
    </div>
  )
}
