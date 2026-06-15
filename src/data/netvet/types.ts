/**
 * NetVet (Net Vet Kft.) business domain model.
 *
 * This is the authoritative, real-content data architecture for the clinic,
 * modeled as related entities (Clinics ↔ Doctors ↔ Services ↔ Equipment ↔
 * Facilities) plus editorial content (Testimonials, FAQ, Blog/News).
 *
 * Notes:
 * - Content is bilingual (`hu` = original Hungarian source, `en` = English).
 * - Proper nouns (names, addresses, phone numbers) are stored as plain strings.
 * - Enums are intentionally avoided (string-literal unions) to stay compatible
 *   with the project's `erasableSyntaxOnly` TypeScript configuration.
 */

export type Locale = 'hu' | 'en'

/** A user-facing string available in both site languages. */
export interface Bilingual {
  hu: string
  en: string
}

export type Weekday =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday'

export type ServiceCategory =
  | 'general'
  | 'surgery'
  | 'diagnostics'
  | 'oncology'
  | 'orthopedics'
  | 'ophthalmology'
  | 'dentistry'
  | 'grooming'
  | 'retail'

export type Species = 'dog' | 'cat' | 'other'

export type ContactChannelType =
  | 'phone'
  | 'mobile'
  | 'email'
  | 'website'
  | 'emergency'

export interface GeoCoordinates {
  latitude: number
  longitude: number
}

export interface PostalAddress {
  street: string
  city: string
  postalCode: string
  countryCode: string
  country: string
  /** Human-readable single-line address. */
  formatted: string
}

/** A 24h time range, e.g. { open: '09:00', close: '19:00' }. */
export interface TimeRange {
  open: string
  close: string
}

export interface DayHours {
  day: Weekday
  closed: boolean
  ranges: TimeRange[]
}

/** Reusable opening-hours schedule, attached to a clinic or a doctor. */
export interface OpeningHours {
  schedule: DayHours[]
  /** Optional clarification (e.g. "Surgical slots by arrangement"). */
  note?: Bilingual
}

export interface ContactChannel {
  type: ContactChannelType
  /** Display value, e.g. "+36 52 531 663" or "netvetkft@gmail.com". */
  value: string
  /** Actionable href, e.g. "tel:+3652531663" or "mailto:...". */
  href: string
  label?: Bilingual
  primary?: boolean
}

export interface SocialLink {
  platform: string
  url: string
  label: string
}

/** Top-level organization / contact information. */
export interface OrganizationInfo {
  legalName: string
  brandName: string
  /** Approximate; derived from the clinic's stated "45 years" of operation. */
  foundedYear: number
  yearsOfService: number
  tagline: Bilingual
  description: Bilingual
  city: string
  region?: string
  country: string
  countryCode: string
  primaryPhone: string
  primaryPhoneHref: string
  emergencyPhone: string
  emergencyPhoneHref: string
  emails: { label: Bilingual; value: string }[]
  websites: string[]
  copyright: string
  social: SocialLink[]
}

export interface Clinic {
  id: string
  slug: string
  name: string
  /** Short role label, e.g. "Primary care & diagnostics center". */
  role: Bilingual
  description: Bilingual
  address: PostalAddress
  geo?: GeoCoordinates
  website?: string
  mapEmbedUrl: string
  mapLink: string
  directions?: Bilingual
  contacts: ContactChannel[]
  hours: OpeningHours
  /** Email used to request an appointment at this clinic. */
  appointmentEmail?: string
  doctorIds: string[]
  serviceIds: string[]
  equipmentIds: string[]
  facilityIds: string[]
}

export interface Doctor {
  id: string
  slug: string
  /** Full name as published, e.g. "Dr. Nagy Otília". */
  name: string
  title: string
  specialties: ServiceCategory[]
  specialtyLabel: Bilingual
  /** Editorial role line shown in team layouts (may differ from specialtyLabel). */
  role?: Bilingual
  credentials?: Bilingual
  /** Human-readable consulting hours for published profiles. */
  consultingHours?: Bilingual
  clinicId: string
  hours?: OpeningHours
  contacts: ContactChannel[]
  bio?: Bilingual
  /** Pull quote for editorial spotlight layouts. */
  quote?: Bilingual
  /** Display tags for team cards (e.g. "Cardiology", "Exotic animals"). */
  focusAreas?: Bilingual[]
  image?: string
  /** Surface on homepage expert spotlight and team preview. */
  featured?: boolean
}

export interface ServiceProcedure {
  name: Bilingual
  description?: Bilingual
}

export interface Service {
  id: string
  slug: string
  category: ServiceCategory
  name: Bilingual
  summary: Bilingual
  description?: Bilingual
  /** Sub-procedures offered within this service. */
  procedures?: ServiceProcedure[]
  species?: Species[]
  clinicIds: string[]
  doctorIds?: string[]
  appointmentRequired: boolean
  featured?: boolean
}

export type EquipmentCategory = 'imaging' | 'surgical' | 'dental' | 'diagnostic'

export interface Equipment {
  id: string
  slug: string
  name: Bilingual
  description: Bilingual
  category: EquipmentCategory
  clinicIds: string[]
}

export interface Facility {
  id: string
  slug: string
  name: Bilingual
  description: Bilingual
  clinicId: string
  features?: Bilingual[]
}

export interface Testimonial {
  id: string
  author: string
  petName?: string
  species?: Species
  /** 1–5 stars. */
  rating: number
  quote: Bilingual
  /** ISO date string. */
  date?: string
  source?: string
  /** Whether the review is verified/published with consent. */
  verified: boolean
}

export type FaqCategory =
  | 'appointments'
  | 'emergency'
  | 'services'
  | 'locations'
  | 'pricing'
  | 'general'

export interface Faq {
  id: string
  category: FaqCategory
  question: Bilingual
  answer: Bilingual
}

export type ArticleCategory = 'campaign' | 'announcement' | 'education' | 'news'

export interface BlogArticle {
  id: string
  slug: string
  title: Bilingual
  excerpt: Bilingual
  body: Bilingual
  category: ArticleCategory
  /** ISO date string. */
  publishedAt: string
  updatedAt?: string
  /** Free-text author when not a rostered doctor (e.g. institutional). */
  author?: string
  /** Doctor id when the author is a named Net Vet veterinarian. */
  authorDoctorId?: string
  /** Originating site, e.g. "netvet.hu". */
  source?: string
  tags?: string[]
  image?: string
  cta?: { label: Bilingual; href: string }
  /** Related roster doctors (explicit editorial links only). */
  doctorIds?: string[]
  serviceIds?: string[]
  clinicIds?: string[]
}

export type PricePageSection =
  | 'consultation'
  | 'diagnostic'
  | 'surgery'
  | 'vaccination'
  | 'emergency'

export interface PriceColumn {
  key: string
  label: Bilingual
  /** `null` means not applicable on the published list. */
  amountHuf: number | null
}

export interface PriceRow {
  id: string
  name: Bilingual
  columns?: PriceColumn[]
  /** Single published amount when the list uses one column. */
  amountHuf?: number
  note?: Bilingual
  serviceId?: string
  clinicIds?: string[]
  requiresConsultation?: boolean
}

export interface PriceTable {
  id: string
  section: PricePageSection
  title: Bilingual
  description?: Bilingual
  rows: PriceRow[]
  disclaimer?: Bilingual
  serviceId?: string
  equipmentId?: string
  clinicIds?: string[]
}

/** Published price list metadata from netvet.hu/árlista. */
export interface PricingMeta {
  effectiveFrom: string
  effectiveFromLabel: Bilingual
  currency: 'HUF'
  includesVat: Bilingual
  indicativeNote: Bilingual
  inquiryEmail: string
  inquiryNote: Bilingual
  surgeryExclusionNote: Bilingual
  diagnosticExclusionNote: Bilingual
  testBloodDrawNote: Bilingual
  paymentMethodsPublished: boolean
  paymentMethodsNote: Bilingual
}

export type GalleryCategory = 'clinics' | 'facilities' | 'equipment' | 'team' | 'historical'

export interface GalleryItem {
  id: string
  category: GalleryCategory
  src: string
  alt: Bilingual
  caption: Bilingual
  clinicId?: string
  facilityId?: string
  equipmentId?: string
  doctorId?: string
  serviceIds?: string[]
}
