import type { Testimonial } from './types'

/**
 * Testimonials / reviews.
 *
 * The current Net Vet Kft. websites do not publish customer testimonials, so
 * this set is intentionally EMPTY — no reviews are fabricated. Populate this
 * array with client-approved, verified reviews (e.g. exported from Google
 * Business Profile) before surfacing a testimonials section in the UI.
 *
 * Example shape (for reference only — do not ship invented content):
 *   {
 *     id: 't1',
 *     author: 'Kovács Anna',
 *     petName: 'Bodri',
 *     species: 'dog',
 *     rating: 5,
 *     quote: { hu: '…', en: '…' },
 *     date: '2026-01-15',
 *     source: 'Google',
 *     verified: true,
 *   }
 */
export const testimonials: Testimonial[] = []
