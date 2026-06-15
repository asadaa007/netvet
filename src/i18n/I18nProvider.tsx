import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { I18nContext, type I18nContextValue } from './i18nContext'
import { detectLocale, switchLocalePath } from './routes'
import type { Locale } from './types'

type ManualLocale = {
  /** Router pathname when the user last switched language without navigating. */
  pathname: string
  locale: Locale
}

/**
 * Locale state decoupled from router navigation so language switches
 * re-render copy in place without remounting the active page.
 * The URL is kept in sync via the History API for bookmarks and SEO.
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const [manualLocale, setManualLocale] = useState<ManualLocale | null>(null)

  const locale =
    manualLocale?.pathname === location.pathname
      ? manualLocale.locale
      : detectLocale(location.pathname)

  // Browser back/forward after a language switch (history.pushState).
  useEffect(() => {
    const onPopState = () => {
      setManualLocale(null)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const switchLocale = useCallback(
    (target: Locale) => {
      if (target === locale) return

      const nextPath = `${switchLocalePath(location.pathname, target)}${location.search}${location.hash}`
      window.history.pushState(null, '', nextPath)
      setManualLocale({ pathname: location.pathname, locale: target })
      document.documentElement.lang = target
    },
    [locale, location.pathname, location.search, location.hash],
  )

  const value = useMemo<I18nContextValue>(
    () => ({ locale, switchLocale }),
    [locale, switchLocale],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
