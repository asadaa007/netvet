import { createContext, useContext } from 'react'
import type { Locale } from './types'

export type I18nContextValue = {
  locale: Locale
  switchLocale: (target: Locale) => void
}

export const I18nContext = createContext<I18nContextValue | null>(null)

export function useI18nContext(): I18nContextValue {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18nContext must be used within I18nProvider')
  }
  return context
}
