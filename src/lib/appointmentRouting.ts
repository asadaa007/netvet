import { siteConfig } from '@/config/site'

const specialtySlugs = new Set(['ortopedia', 'szemeszet', 'fogaszat'])

type TranslateFn = (key: string, vars?: Record<string, string>) => string

/** Resolve the correct appointment inbox from clinic and service selection. */
export function getAppointmentEmail(
  clinic?: string,
  service?: string,
): string {
  if (clinic === 'lehel-20') return siteConfig.emails.specialty
  if (service && specialtySlugs.has(service)) return siteConfig.emails.specialty
  return siteConfig.emails.appointments
}

export function formatAppointmentMailBody(
  data: {
    ownerName: string
    email: string
    phone: string
    petName: string
    petType: string
    petBreed?: string
    petAge?: string
    clinic?: string
    visitedBefore?: string
    service: string
    preferredDate: string
    preferredTime: string
    notes?: string
  },
  translate: TranslateFn,
  labels?: {
    service?: string
    clinic?: string
    petType?: string
    visitedBefore?: string
    preferredTime?: string
  },
): string {
  const notSpecified = translate('forms.appointment.mailto.notSpecified')
  const lines = [
    translate('forms.appointment.mailto.header'),
    '',
    `${translate('forms.appointment.mailto.owner')}: ${data.ownerName}`,
    `${translate('forms.appointment.mailto.email')}: ${data.email}`,
    `${translate('forms.appointment.mailto.phone')}: ${data.phone}`,
    `${translate('forms.appointment.mailto.visitedBefore')}: ${labels?.visitedBefore ?? data.visitedBefore ?? notSpecified}`,
    '',
    `${translate('forms.appointment.mailto.pet')}: ${data.petName}`,
    `${translate('forms.appointment.mailto.species')}: ${labels?.petType ?? data.petType}`,
    `${translate('forms.appointment.mailto.breed')}: ${data.petBreed || notSpecified}`,
    `${translate('forms.appointment.mailto.age')}: ${data.petAge || notSpecified}`,
    '',
    `${translate('forms.appointment.mailto.clinic')}: ${labels?.clinic ?? data.clinic ?? notSpecified}`,
    `${translate('forms.appointment.mailto.service')}: ${labels?.service ?? data.service}`,
    `${translate('forms.appointment.mailto.preferredDate')}: ${data.preferredDate}`,
    `${translate('forms.appointment.mailto.preferredTime')}: ${labels?.preferredTime ?? data.preferredTime}`,
  ]
  if (data.notes?.trim()) {
    lines.push('', `${translate('forms.appointment.mailto.notes')}: ${data.notes.trim()}`)
  }
  return lines.join('\n')
}

export function buildAppointmentMailto(
  data: Parameters<typeof formatAppointmentMailBody>[0],
  translate: TranslateFn,
  labels?: Parameters<typeof formatAppointmentMailBody>[2],
): string {
  const to = getAppointmentEmail(data.clinic, data.service)
  const subject = encodeURIComponent(
    translate('forms.appointment.mailto.subject', {
      petName: data.petName,
      service: labels?.service ?? data.service,
    }),
  )
  const body = encodeURIComponent(formatAppointmentMailBody(data, translate, labels))
  return `mailto:${to}?subject=${subject}&body=${body}`
}

/**
 * Integration points (no server in current static deployment):
 *
 * - mailto: (default) Opens the visitor's email client — used by AppointmentForm.
 * - Formspree / Netlify Forms: add env-driven POST in AppointmentForm onSubmit.
 * - Custom API: POST JSON; keep getAppointmentEmail() for inbox routing.
 */
