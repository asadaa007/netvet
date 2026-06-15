import { siteConfig } from '@/config/site'
import type { ContactFormValues } from '@/lib/schemas'

type TranslateFn = (key: string, vars?: Record<string, string>) => string

export type ContactReason = ContactFormValues['reason']

/**
 * Route contact enquiries to the correct clinic inbox.
 * Mirrors real Net Vet email channels from siteConfig / netvet.hu.
 */
export function getContactEmail(reason: ContactReason): string {
  switch (reason) {
    case 'appointment':
      return siteConfig.emails.appointments
    case 'billing':
    case 'records':
    case 'feedback':
    case 'general':
    default:
      return siteConfig.emails.general
  }
}

export function formatContactMailBody(
  data: ContactFormValues,
  translate: TranslateFn,
  labels?: { reason?: string },
): string {
  const notSpecified = translate('forms.contact.mailto.notSpecified')
  const lines = [
    translate('forms.contact.mailto.header'),
    '',
    `${translate('forms.contact.mailto.name')}: ${data.name}`,
    `${translate('forms.contact.mailto.email')}: ${data.email}`,
    `${translate('forms.contact.mailto.phone')}: ${data.phone?.trim() || notSpecified}`,
    `${translate('forms.contact.mailto.reason')}: ${labels?.reason ?? data.reason}`,
    '',
    `${translate('forms.contact.mailto.message')}:`,
    data.message.trim(),
  ]
  return lines.join('\n')
}

export function buildContactMailto(
  data: ContactFormValues,
  translate: TranslateFn,
  labels?: { reason?: string },
): string {
  const to = getContactEmail(data.reason)
  const subject = encodeURIComponent(
    translate('forms.contact.mailto.subject', {
      reason: labels?.reason ?? data.reason,
      name: data.name,
    }),
  )
  const body = encodeURIComponent(formatContactMailBody(data, translate, labels))
  return `mailto:${to}?subject=${subject}&body=${body}`
}

/**
 * Integration points (no server in current static deployment):
 *
 * - mailto: (default) Opens the visitor's email client — used by ContactForm.
 * - Formspree / Netlify Forms: add env-driven POST in ContactForm onSubmit
 *   without changing field names or validation schemas.
 * - Custom API: POST JSON to your endpoint; keep getContactEmail() for routing.
 */
