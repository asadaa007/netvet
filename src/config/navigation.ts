import type { RouteId } from '@/i18n/types'

/** Flat list for footer and sitemap-style link rolls. */
export const primaryNavItems: { routeId: RouteId; labelKey: string }[] = [
  { routeId: 'home', labelKey: 'nav.home' },
  { routeId: 'services', labelKey: 'nav.services' },
  { routeId: 'locations', labelKey: 'nav.locations' },
  { routeId: 'facilities', labelKey: 'nav.facilities' },
  { routeId: 'equipment', labelKey: 'nav.equipment' },
  { routeId: 'pricing', labelKey: 'nav.pricing' },
  { routeId: 'gallery', labelKey: 'nav.gallery' },
  { routeId: 'news', labelKey: 'nav.news' },
  { routeId: 'about', labelKey: 'nav.about' },
  { routeId: 'team', labelKey: 'nav.team' },
  { routeId: 'contact', labelKey: 'nav.contact' },
]

export type NavMegaLink = {
  routeId: RouteId
  labelKey: string
  descriptionKey: string
}

export type NavMegaGroup = {
  id: string
  labelKey: string
  items: NavMegaLink[]
}

/** Top-level header: mega panels + direct links (home via logo only). */
export const headerMegaGroups: NavMegaGroup[] = [
  {
    id: 'care',
    labelKey: 'nav.mega.care.label',
    items: [
      {
        routeId: 'services',
        labelKey: 'nav.services',
        descriptionKey: 'nav.mega.care.servicesDesc',
      },
      {
        routeId: 'pricing',
        labelKey: 'nav.pricing',
        descriptionKey: 'nav.mega.care.pricingDesc',
      },
    ],
  },
  {
    id: 'clinics',
    labelKey: 'nav.mega.clinics.label',
    items: [
      {
        routeId: 'locations',
        labelKey: 'nav.locations',
        descriptionKey: 'nav.mega.clinics.locationsDesc',
      },
      {
        routeId: 'facilities',
        labelKey: 'nav.facilities',
        descriptionKey: 'nav.mega.clinics.facilitiesDesc',
      },
      {
        routeId: 'equipment',
        labelKey: 'nav.equipment',
        descriptionKey: 'nav.mega.clinics.equipmentDesc',
      },
      {
        routeId: 'gallery',
        labelKey: 'nav.gallery',
        descriptionKey: 'nav.mega.clinics.galleryDesc',
      },
    ],
  },
  {
    id: 'institute',
    labelKey: 'nav.mega.institute.label',
    items: [
      {
        routeId: 'about',
        labelKey: 'nav.about',
        descriptionKey: 'nav.mega.institute.aboutDesc',
      },
      {
        routeId: 'team',
        labelKey: 'nav.team',
        descriptionKey: 'nav.mega.institute.teamDesc',
      },
      {
        routeId: 'news',
        labelKey: 'nav.news',
        descriptionKey: 'nav.mega.institute.newsDesc',
      },
    ],
  },
]

export const headerDirectLinks: { routeId: RouteId; labelKey: string }[] = [
  { routeId: 'contact', labelKey: 'nav.contact' },
]

/** Mobile drawer — grouped sections mirroring mega nav. */
export const mobileNavSections: { labelKey: string; items: NavMegaLink[] }[] = [
  ...headerMegaGroups.map(({ labelKey, items }) => ({ labelKey, items })),
]

export function routeIdsInMegaGroup(group: NavMegaGroup): RouteId[] {
  return group.items.map((item) => item.routeId)
}
