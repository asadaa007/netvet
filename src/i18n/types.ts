export type Locale = 'hu' | 'en'

export const DEFAULT_LOCALE: Locale = 'hu'
export const LOCALES: Locale[] = ['hu', 'en']

export type RouteId =
  | 'home'
  | 'services'
  | 'locations'
  | 'facilities'
  | 'equipment'
  | 'pricing'
  | 'gallery'
  | 'news'
  | 'about'
  | 'team'
  | 'contact'
  | 'appointment'
