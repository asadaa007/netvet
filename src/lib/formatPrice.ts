import type { Locale } from '@/data/netvet/types'

/** Format a published HUF amount for display. */
export function formatPriceHuf(amount: number, locale: Locale = 'hu'): string {
  if (locale === 'hu') {
    return `${amount.toLocaleString('hu-HU')} Ft`
  }
  return `HUF ${amount.toLocaleString('en-GB')}`
}
