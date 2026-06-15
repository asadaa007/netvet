import type { Locale, RouteId } from './types'
import { DEFAULT_LOCALE } from './types'

/** Canonical localized paths for each route. */
export const routePaths: Record<RouteId, Record<Locale, string>> = {
  home: { hu: '/', en: '/en' },
  services: { hu: '/szolgaltatasok', en: '/en/services' },
  locations: { hu: '/rendeloink', en: '/en/locations' },
  facilities: { hu: '/felszereltseg', en: '/en/facilities' },
  equipment: { hu: '/berendezesek', en: '/en/equipment' },
  pricing: { hu: '/arak', en: '/en/pricing' },
  gallery: { hu: '/galeria', en: '/en/gallery' },
  news: { hu: '/hirek', en: '/en/news' },
  about: { hu: '/rolunk', en: '/en/about' },
  team: { hu: '/csapat', en: '/en/team' },
  contact: { hu: '/kapcsolat', en: '/en/contact' },
  appointment: { hu: '/idopont', en: '/en/appointment' },
}

/** Pre-migration English slugs → localized equivalents. */
export const legacyPathRedirects: Record<string, Record<Locale, string>> = {
  '/services': routePaths.services,
  '/about': routePaths.about,
  '/team': routePaths.team,
  '/contact': routePaths.contact,
  '/appointment': routePaths.appointment,
  '/locations': routePaths.locations,
  '/equipment': routePaths.equipment,
  '/facilities': routePaths.facilities,
  '/pricing': routePaths.pricing,
  '/gallery': routePaths.gallery,
  '/news': routePaths.news,
}

const slugToRouteId: Record<string, RouteId> = {
  '': 'home',
  szolgaltatasok: 'services',
  rendeloink: 'locations',
  felszereltseg: 'facilities',
  berendezesek: 'equipment',
  arak: 'pricing',
  galeria: 'gallery',
  hirek: 'news',
  rolunk: 'about',
  csapat: 'team',
  kapcsolat: 'contact',
  idopont: 'appointment',
  services: 'services',
  locations: 'locations',
  facilities: 'facilities',
  equipment: 'equipment',
  pricing: 'pricing',
  gallery: 'gallery',
  news: 'news',
  about: 'about',
  team: 'team',
  contact: 'contact',
  appointment: 'appointment',
}

export function detectLocale(pathname: string): Locale {
  if (pathname === '/en' || pathname.startsWith('/en/')) return 'en'
  return 'hu'
}

export function localizedPath(routeId: RouteId, locale: Locale = DEFAULT_LOCALE): string {
  return routePaths[routeId][locale]
}

/** Build a localized appointment URL with optional query params and hash. */
export function appointmentPath(
  locale: Locale = DEFAULT_LOCALE,
  options?: { clinic?: string; service?: string; hash?: string },
): string {
  const base = localizedPath('appointment', locale)
  const params = new URLSearchParams()
  if (options?.clinic) params.set('clinic', options.clinic)
  if (options?.service) params.set('service', options.service)
  const query = params.toString()
  const hash = options?.hash
    ? options.hash.startsWith('#')
      ? options.hash
      : `#${options.hash}`
    : ''
  return `${base}${query ? `?${query}` : ''}${hash}`
}

/** Base paths for doctor profile pages (without slug). */
export const doctorProfileBase: Record<Locale, string> = {
  hu: '/orvosok',
  en: '/en/doctors',
}

/** Build a localized doctor profile URL from a netvet doctor slug. */
export function doctorProfilePath(slug: string, locale: Locale = DEFAULT_LOCALE): string {
  return `${doctorProfileBase[locale]}/${slug}`
}

/** Extract doctor slug from a profile pathname, or null if not a profile route. */
export function parseDoctorSlug(pathname: string): string | null {
  const huMatch = pathname.match(/^\/orvosok\/([^/]+)\/?$/)
  if (huMatch?.[1]) return huMatch[1]

  const enMatch = pathname.match(/^\/en\/doctors\/([^/]+)\/?$/)
  if (enMatch?.[1]) return enMatch[1]

  return null
}

export function isDoctorProfilePath(pathname: string): boolean {
  return parseDoctorSlug(pathname) !== null
}

/** Base paths for news listing (without slug). */
export const newsListBase: Record<Locale, string> = {
  hu: '/hirek',
  en: '/en/news',
}

export function newsListPath(locale: Locale = DEFAULT_LOCALE): string {
  return newsListBase[locale]
}

/** Build a localized article URL from a netvet article slug. */
export function articlePath(slug: string, locale: Locale = DEFAULT_LOCALE): string {
  return `${newsListBase[locale]}/${slug}`
}

/** Extract article slug from a news detail pathname, or null if not an article route. */
export function parseArticleSlug(pathname: string): string | null {
  const huMatch = pathname.match(/^\/hirek\/([^/]+)\/?$/)
  if (huMatch?.[1]) return huMatch[1]

  const enMatch = pathname.match(/^\/en\/news\/([^/]+)\/?$/)
  if (enMatch?.[1]) return enMatch[1]

  return null
}

export function isArticlePath(pathname: string): boolean {
  return parseArticleSlug(pathname) !== null
}

/** Build a localized service detail URL from a netvet service slug. */
export function serviceDetailPath(slug: string, locale: Locale = DEFAULT_LOCALE): string {
  return `${routePaths.services[locale]}/${slug}`
}

/** Extract service slug from a service detail pathname, or null if not a detail route. */
export function parseServiceSlug(pathname: string): string | null {
  const huMatch = pathname.match(/^\/szolgaltatasok\/([^/]+)\/?$/)
  if (huMatch?.[1]) return huMatch[1]

  const enMatch = pathname.match(/^\/en\/services\/([^/]+)\/?$/)
  if (enMatch?.[1]) return enMatch[1]

  return null
}

export function isServiceDetailPath(pathname: string): boolean {
  return parseServiceSlug(pathname) !== null
}

/** Build a localized equipment detail URL from a netvet equipment slug. */
export function equipmentDetailPath(slug: string, locale: Locale = DEFAULT_LOCALE): string {
  return `${routePaths.equipment[locale]}/${slug}`
}

/** Extract equipment slug from an equipment detail pathname, or null if not a detail route. */
export function parseEquipmentSlug(pathname: string): string | null {
  const huMatch = pathname.match(/^\/berendezesek\/([^/]+)\/?$/)
  if (huMatch?.[1]) return huMatch[1]

  const enMatch = pathname.match(/^\/en\/equipment\/([^/]+)\/?$/)
  if (enMatch?.[1]) return enMatch[1]

  return null
}

export function isEquipmentDetailPath(pathname: string): boolean {
  return parseEquipmentSlug(pathname) !== null
}

/** Build a localized facility detail URL from a netvet facility slug. */
export function facilityDetailPath(slug: string, locale: Locale = DEFAULT_LOCALE): string {
  return `${routePaths.facilities[locale]}/${slug}`
}

/** Extract facility slug from a facility detail pathname, or null if not a detail route. */
export function parseFacilitySlug(pathname: string): string | null {
  const huMatch = pathname.match(/^\/felszereltseg\/([^/]+)\/?$/)
  if (huMatch?.[1]) return huMatch[1]

  const enMatch = pathname.match(/^\/en\/facilities\/([^/]+)\/?$/)
  if (enMatch?.[1]) return enMatch[1]

  return null
}

export function isFacilityDetailPath(pathname: string): boolean {
  return parseFacilitySlug(pathname) !== null
}

/** Resolve a pathname (any locale) to a route id, or null if unknown. */
export function resolveRouteId(pathname: string): RouteId | null {
  let path = pathname
  if (path === '/en') return 'home'
  if (path.startsWith('/en/')) path = path.slice(3)
  const slug = path.replace(/^\//, '').split('/')[0] ?? ''
  return slugToRouteId[slug] ?? null
}

/** Build the same page URL in another locale (for language switcher + hreflang). */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const doctorSlug = parseDoctorSlug(pathname)
  if (doctorSlug) {
    return doctorProfilePath(doctorSlug, targetLocale)
  }

  const articleSlug = parseArticleSlug(pathname)
  if (articleSlug) {
    return articlePath(articleSlug, targetLocale)
  }

  const serviceSlug = parseServiceSlug(pathname)
  if (serviceSlug) {
    return serviceDetailPath(serviceSlug, targetLocale)
  }

  const equipmentSlug = parseEquipmentSlug(pathname)
  if (equipmentSlug) {
    return equipmentDetailPath(equipmentSlug, targetLocale)
  }

  const facilitySlug = parseFacilitySlug(pathname)
  if (facilitySlug) {
    return facilityDetailPath(facilitySlug, targetLocale)
  }

  const routeId = resolveRouteId(pathname)
  if (!routeId) {
    return targetLocale === 'hu' ? '/' : '/en'
  }
  return localizedPath(routeId, targetLocale)
}

/** Path used for SEO canonical + hreflang (without query/hash). */
export function canonicalPath(pathname: string): string {
  const doctorSlug = parseDoctorSlug(pathname)
  if (doctorSlug) {
    return doctorProfilePath(doctorSlug, detectLocale(pathname))
  }

  const articleSlug = parseArticleSlug(pathname)
  if (articleSlug) {
    return articlePath(articleSlug, detectLocale(pathname))
  }

  const serviceSlug = parseServiceSlug(pathname)
  if (serviceSlug) {
    return serviceDetailPath(serviceSlug, detectLocale(pathname))
  }

  const equipmentSlug = parseEquipmentSlug(pathname)
  if (equipmentSlug) {
    return equipmentDetailPath(equipmentSlug, detectLocale(pathname))
  }

  const facilitySlug = parseFacilitySlug(pathname)
  if (facilitySlug) {
    return facilityDetailPath(facilitySlug, detectLocale(pathname))
  }

  const routeId = resolveRouteId(pathname)
  const locale = detectLocale(pathname)
  if (!routeId) return pathname
  return localizedPath(routeId, locale)
}
