import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { siteConfig } from '@/config/site'
import { localizedPath, resolveRouteId, parseDoctorSlug, parseArticleSlug, parseServiceSlug, parseEquipmentSlug, parseFacilitySlug, doctorProfilePath, articlePath, serviceDetailPath, equipmentDetailPath, facilityDetailPath } from '@/i18n/routes'
import { useI18n } from '@/i18n/useI18n'
import { translate } from '@/i18n/translate'
import type { Locale } from '@/i18n/types'

type SeoProps = {
  title: string
  description?: string
  /** Path-relative canonical override; defaults to localized current route. */
  canonicalPath?: string
  image?: string
  type?: 'website' | 'article'
  /** Extra JSON-LD structured data objects to inject for this page. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
  noIndex?: boolean
}

const DATA_ATTR = 'data-seo'

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  )
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    el.setAttribute(DATA_ATTR, 'true')
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`
  let el = document.head.querySelector<HTMLLinkElement>(selector)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    el.setAttribute(DATA_ATTR, 'true')
    if (hreflang) el.setAttribute('hreflang', hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function removeSeoHreflangLinks() {
  document.head
    .querySelectorAll(`link[rel="alternate"][${DATA_ATTR}]`)
    .forEach((node) => node.remove())
}

function absoluteUrl(path: string): string {
  return `${siteConfig.url}${path === '/' ? '' : path}`
}

/**
 * Imperative head manager with hreflang alternates and document `lang`.
 */
export function Seo({
  title,
  description,
  canonicalPath: canonicalOverride,
  image = `${siteConfig.url}/og-image.jpg`,
  type = 'website',
  jsonLd,
  noIndex = false,
}: SeoProps) {
  const location = useLocation()
  const { locale, canonical } = useI18n()

  useEffect(() => {
    const siteDescription = translate(locale, 'seo.siteDescription')
    const resolvedDescription = description ?? siteDescription
    const fullTitle =
      title === siteConfig.name
        ? `${siteConfig.name} | ${translate(locale, 'seo.siteTitleSuffix')}`
        : `${title} | ${siteConfig.name}`
    document.title = fullTitle
    document.documentElement.lang = locale

    const path = canonicalOverride ?? canonical
    const canonicalUrl = absoluteUrl(path)

    upsertMeta('name', 'description', resolvedDescription)
    upsertMeta('name', 'robots', noIndex ? 'noindex,nofollow' : 'index,follow')

    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', resolvedDescription)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('property', 'og:image', image)
    upsertMeta('property', 'og:site_name', siteConfig.name)
    upsertMeta('property', 'og:locale', locale === 'hu' ? 'hu_HU' : 'en_GB')

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', resolvedDescription)
    upsertMeta('name', 'twitter:image', image)

    upsertLink('canonical', canonicalUrl)

    removeSeoHreflangLinks()
    const doctorSlug = parseDoctorSlug(location.pathname)
    const articleSlug = parseArticleSlug(location.pathname)
    const serviceSlug = parseServiceSlug(location.pathname)
    const equipmentSlug = parseEquipmentSlug(location.pathname)
    const facilitySlug = parseFacilitySlug(location.pathname)
    const routeId = resolveRouteId(location.pathname)

    if (!noIndex) {
      if (doctorSlug) {
        ;(['hu', 'en'] as Locale[]).forEach((loc) => {
          upsertLink('alternate', absoluteUrl(doctorProfilePath(doctorSlug, loc)), loc)
        })
        upsertLink('alternate', absoluteUrl(doctorProfilePath(doctorSlug, 'hu')), 'x-default')
      } else if (articleSlug) {
        ;(['hu', 'en'] as Locale[]).forEach((loc) => {
          upsertLink('alternate', absoluteUrl(articlePath(articleSlug, loc)), loc)
        })
        upsertLink('alternate', absoluteUrl(articlePath(articleSlug, 'hu')), 'x-default')
      } else if (serviceSlug) {
        ;(['hu', 'en'] as Locale[]).forEach((loc) => {
          upsertLink('alternate', absoluteUrl(serviceDetailPath(serviceSlug, loc)), loc)
        })
        upsertLink('alternate', absoluteUrl(serviceDetailPath(serviceSlug, 'hu')), 'x-default')
      } else if (equipmentSlug) {
        ;(['hu', 'en'] as Locale[]).forEach((loc) => {
          upsertLink('alternate', absoluteUrl(equipmentDetailPath(equipmentSlug, loc)), loc)
        })
        upsertLink('alternate', absoluteUrl(equipmentDetailPath(equipmentSlug, 'hu')), 'x-default')
      } else if (facilitySlug) {
        ;(['hu', 'en'] as Locale[]).forEach((loc) => {
          upsertLink('alternate', absoluteUrl(facilityDetailPath(facilitySlug, loc)), loc)
        })
        upsertLink('alternate', absoluteUrl(facilityDetailPath(facilitySlug, 'hu')), 'x-default')
      } else if (routeId) {
        ;(['hu', 'en'] as Locale[]).forEach((loc) => {
          upsertLink('alternate', absoluteUrl(localizedPath(routeId, loc)), loc)
        })
        upsertLink('alternate', absoluteUrl(localizedPath(routeId, 'hu')), 'x-default')
      }
    }

    const existing = document.head.querySelectorAll(
      `script[type="application/ld+json"][${DATA_ATTR}]`,
    )
    existing.forEach((node) => node.remove())

    if (jsonLd) {
      const blocks = Array.isArray(jsonLd) ? jsonLd : [jsonLd]
      blocks.forEach((block) => {
        const script = document.createElement('script')
        script.type = 'application/ld+json'
        script.setAttribute(DATA_ATTR, 'true')
        script.textContent = JSON.stringify(block)
        document.head.appendChild(script)
      })
    }
  }, [
    title,
    description,
    canonicalOverride,
    canonical,
    image,
    type,
    jsonLd,
    noIndex,
    locale,
    location.pathname,
  ])

  return null
}
