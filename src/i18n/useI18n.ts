import { useCallback, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { t as netvetT, type Bilingual } from '@/data/netvet'
import { useI18nContext } from './i18nContext'
import {
  doctorProfilePath,
  articlePath,
  serviceDetailPath,
  equipmentDetailPath,
  facilityDetailPath,
  localizedPath,
  appointmentPath as appointmentPathFn,
  switchLocalePath,
} from './routes'
import { translate } from './translate'
import type { Locale, RouteId } from './types'

export function useI18n() {
  const location = useLocation()
  const { locale, switchLocale } = useI18nContext()

  const t = useCallback(
    (key: string, vars?: Record<string, string>) => translate(locale, key, vars),
    [locale],
  )
  const path = useCallback(
    (routeId: RouteId) => localizedPath(routeId, locale),
    [locale],
  )
  const doctorPath = useCallback(
    (slug: string) => doctorProfilePath(slug, locale),
    [locale],
  )
  const articlePathFn = useCallback(
    (slug: string) => articlePath(slug, locale),
    [locale],
  )
  const servicePath = useCallback(
    (slug: string) => serviceDetailPath(slug, locale),
    [locale],
  )
  const equipmentPath = useCallback(
    (slug: string) => equipmentDetailPath(slug, locale),
    [locale],
  )
  const facilityPath = useCallback(
    (slug: string) => facilityDetailPath(slug, locale),
    [locale],
  )
  const appointmentPath = useCallback(
    (options?: { clinic?: string; service?: string; hash?: string }) =>
      appointmentPathFn(locale, options),
    [locale],
  )
  const nt = useCallback(
    (value: Bilingual) => netvetT(value, locale),
    [locale],
  )
  const alternatePath = useCallback(
    (target: Locale) => switchLocalePath(location.pathname, target),
    [location.pathname],
  )
  const canonical = useMemo(
    () => switchLocalePath(location.pathname, locale),
    [location.pathname, locale],
  )

  return {
    locale,
    t,
    path,
    doctorPath,
    articlePath: articlePathFn,
    servicePath,
    equipmentPath,
    facilityPath,
    appointmentPath,
    nt,
    alternatePath,
    canonical,
    switchLocale,
  }
}

export {
  detectLocale,
  localizedPath,
  doctorProfilePath,
  articlePath,
  serviceDetailPath,
  equipmentDetailPath,
  facilityDetailPath,
  appointmentPath,
  switchLocalePath,
  canonicalPath,
} from './routes'
export { translate } from './translate'
export type { Locale, RouteId } from './types'
