/**
 * NetVet (Net Vet Kft.) business data — single entry point.
 *
 * Import the typed datasets and helper selectors from here, e.g.:
 *   import { clinics, getServicesByClinic } from '@/data/netvet'
 *
 * This layer is UI-agnostic: it holds real business content and relationships
 * only. Components can be migrated onto it incrementally.
 */
import { organization } from './organization'
import { clinics } from './clinics'
import { doctors } from './doctors'
import { services } from './services'
import { equipment } from './equipment'
import { facilities } from './facilities'
import { testimonials } from './testimonials'
import { faqs } from './faqs'
import { blog } from './blog'
import { pricingMeta, priceTables } from './pricing'
import { galleryItems } from './gallery'
import type {
  Clinic,
  Doctor,
  Service,
  ServiceCategory,
  Equipment,
  Facility,
  BlogArticle,
  ArticleCategory,
  Bilingual,
  Locale,
  Faq,
  PricePageSection,
  PriceTable,
  GalleryCategory,
  GalleryItem,
} from './types'

// ── Datasets ────────────────────────────────────────────────────────
export { organization } from './organization'
export { clinics } from './clinics'
export { doctors } from './doctors'
export { services } from './services'
export { equipment } from './equipment'
export { facilities } from './facilities'
export { testimonials } from './testimonials'
export { faqs } from './faqs'
export { blog } from './blog'
export { pricingMeta, priceTables } from './pricing'
export { galleryItems, galleryCategories } from './gallery'

// ── Types ───────────────────────────────────────────────────────────
export type * from './types'

/** Aggregate snapshot of the entire business dataset. */
export const netvet = {
  organization,
  clinics,
  doctors,
  services,
  equipment,
  facilities,
  testimonials,
  faqs,
  blog,
  pricingMeta,
  priceTables,
  galleryItems,
} as const

// ── Selectors ───────────────────────────────────────────────────────

export const getClinicById = (id: string): Clinic | undefined =>
  clinics.find((clinic) => clinic.id === id)

export const getDoctorById = (id: string): Doctor | undefined =>
  doctors.find((doctor) => doctor.id === id)

export const getDoctorBySlug = (slug: string): Doctor | undefined =>
  doctors.find((doctor) => doctor.slug === slug)

export const getServicesByDoctor = (doctorId: string): Service[] =>
  services.filter((service) => service.doctorIds?.includes(doctorId))

export const getClinicsByDoctor = (doctorId: string): Clinic[] => {
  const doctor = getDoctorById(doctorId)
  const clinicIds = new Set<string>()
  if (doctor) clinicIds.add(doctor.clinicId)
  getServicesByDoctor(doctorId).forEach((service) =>
    service.clinicIds.forEach((id) => clinicIds.add(id)),
  )
  return [...clinicIds]
    .map((id) => getClinicById(id))
    .filter((clinic): clinic is Clinic => Boolean(clinic))
}

export const getEquipmentByDoctor = (doctorId: string): Equipment[] => {
  const clinicIds = new Set(getClinicsByDoctor(doctorId).map((clinic) => clinic.id))
  return equipment.filter((item) => item.clinicIds.some((id) => clinicIds.has(id)))
}

export const getServiceById = (id: string): Service | undefined =>
  services.find((service) => service.id === id)

export const getServiceBySlug = (slug: string): Service | undefined =>
  services.find((service) => service.slug === slug)

export const getServicesByCategory = (category: ServiceCategory): Service[] =>
  services.filter((service) => service.category === category)

export const getFeaturedServices = (): Service[] =>
  services.filter((service) => service.featured)

export const getServicesByClinic = (clinicId: string): Service[] =>
  services.filter((service) => service.clinicIds.includes(clinicId))

export const getDoctorsByClinic = (clinicId: string): Doctor[] =>
  doctors.filter((doctor) => doctor.clinicId === clinicId)

export const getDoctorsByService = (serviceId: string): Doctor[] => {
  const service = getServiceById(serviceId)
  if (!service?.doctorIds) return []
  return service.doctorIds
    .map((id) => getDoctorById(id))
    .filter((doctor): doctor is Doctor => Boolean(doctor))
}

export const getClinicsByService = (serviceId: string): Clinic[] => {
  const service = getServiceById(serviceId)
  if (!service) return []
  return service.clinicIds
    .map((id) => getClinicById(id))
    .filter((clinic): clinic is Clinic => Boolean(clinic))
}

export const getEquipmentByService = (serviceId: string): Equipment[] => {
  const service = getServiceById(serviceId)
  if (!service) return []
  const clinicIds = new Set(service.clinicIds)
  return equipment.filter((item) => item.clinicIds.some((id) => clinicIds.has(id)))
}

export const getRelatedServices = (service: Service, limit = 4): Service[] => {
  return services
    .filter((candidate) => candidate.id !== service.id)
    .map((candidate) => {
      const sharedClinics = candidate.clinicIds.filter((id) =>
        service.clinicIds.includes(id),
      ).length
      const categoryMatch = candidate.category === service.category ? 2 : 0
      return { candidate, score: categoryMatch + sharedClinics }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => candidate)
}

export const getFeaturedDoctors = (): Doctor[] =>
  doctors.filter((doctor) => doctor.featured)

export const getDoctorRole = (doctor: Doctor, locale: Locale = 'hu'): string =>
  doctor.role ? t(doctor.role, locale) : t(doctor.specialtyLabel, locale)

export const getDoctorFocusAreas = (
  doctor: Doctor,
  locale: Locale = 'hu',
): string[] => doctor.focusAreas?.map((area) => t(area, locale)) ?? []

export const getDoctorPrimaryContact = (
  doctor: Doctor,
): { value: string; href: string } | undefined => {
  const contact =
    doctor.contacts.find((c) => c.primary) ??
    doctor.contacts.find((c) => c.type === 'mobile' || c.type === 'phone')
  return contact ? { value: contact.value, href: contact.href } : undefined
}

export const getDoctorImage = (doctor: Doctor): string | undefined =>
  doctor.image

export const getFaqsByCategory = (category: Faq['category']): Faq[] =>
  faqs.filter((faq) => faq.category === category)

export const getEquipmentByClinic = (clinicId: string): Equipment[] =>
  equipment.filter((item) => item.clinicIds.includes(clinicId))

export const getEquipmentBySlug = (slug: string): Equipment | undefined =>
  equipment.find((item) => item.slug === slug)

export const getEquipmentById = (id: string): Equipment | undefined =>
  equipment.find((item) => item.id === id)

export const getServicesByEquipment = (equipmentId: string): Service[] => {
  const item = getEquipmentById(equipmentId)
  if (!item) return []
  const clinicIds = new Set(item.clinicIds)
  return services.filter((service) =>
    service.clinicIds.some((id) => clinicIds.has(id)),
  )
}

export const getDoctorsByEquipment = (equipmentId: string): Doctor[] => {
  const item = getEquipmentById(equipmentId)
  if (!item) return []
  const clinicIds = new Set(item.clinicIds)
  const doctorIds = new Set<string>()
  doctors
    .filter((doctor) => clinicIds.has(doctor.clinicId))
    .forEach((doctor) => doctorIds.add(doctor.id))
  getServicesByEquipment(equipmentId).forEach((service) =>
    service.doctorIds?.forEach((id) => doctorIds.add(id)),
  )
  return [...doctorIds]
    .map((id) => getDoctorById(id))
    .filter((doctor): doctor is Doctor => Boolean(doctor))
}

export const getFacilitiesByEquipment = (equipmentId: string): Facility[] => {
  const item = getEquipmentById(equipmentId)
  if (!item) return []
  const clinicIds = new Set(item.clinicIds)
  return facilities.filter((facility) => clinicIds.has(facility.clinicId))
}

export const getRelatedEquipment = (item: Equipment, limit = 4): Equipment[] =>
  equipment
    .filter((candidate) => candidate.id !== item.id)
    .map((candidate) => {
      const sharedClinics = candidate.clinicIds.filter((id) =>
        item.clinicIds.includes(id),
      ).length
      const categoryMatch = candidate.category === item.category ? 2 : 0
      return { candidate, score: categoryMatch + sharedClinics }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => candidate)

export const getFacilitiesByClinic = (clinicId: string): Facility[] =>
  facilities.filter((facility) => facility.clinicId === clinicId)

export const getFacilityBySlug = (slug: string): Facility | undefined =>
  facilities.find((facility) => facility.slug === slug)

export const getFacilityById = (id: string): Facility | undefined =>
  facilities.find((facility) => facility.id === id)

export const getEquipmentByFacility = (facilityId: string): Equipment[] => {
  const facility = getFacilityById(facilityId)
  if (!facility) return []
  return getEquipmentByClinic(facility.clinicId)
}

export const getServicesByFacility = (facilityId: string): Service[] => {
  const facility = getFacilityById(facilityId)
  if (!facility) return []
  return getServicesByClinic(facility.clinicId)
}

export const getDoctorsByFacility = (facilityId: string): Doctor[] => {
  const facility = getFacilityById(facilityId)
  if (!facility) return []
  return getDoctorsByClinic(facility.clinicId)
}

export const getRelatedFacilities = (facility: Facility, limit = 3): Facility[] =>
  facilities
    .filter((candidate) => candidate.id !== facility.id)
    .map((candidate) => {
      const sameClinic = candidate.clinicId === facility.clinicId ? 2 : 0
      return { candidate, score: sameClinic }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => candidate)

export const getPriceTablesBySection = (section: PricePageSection): PriceTable[] =>
  priceTables.filter((table) => table.section === section)

export const getPricingFaqs = (): Faq[] => faqs.filter((faq) => faq.category === 'pricing')

export const getGalleryItems = (): GalleryItem[] => galleryItems

export const getGalleryItemsByCategory = (category: GalleryCategory): GalleryItem[] =>
  galleryItems.filter((item) => item.category === category)

export const getGalleryItemById = (id: string): GalleryItem | undefined =>
  galleryItems.find((item) => item.id === id)

export const getArticleBySlug = (slug: string): BlogArticle | undefined =>
  blog.find((article) => article.slug === slug)

export const getArticleById = (id: string): BlogArticle | undefined =>
  blog.find((article) => article.id === id)

/** Articles sorted newest-first by publish date. */
export const getArticlesByDate = (): BlogArticle[] =>
  [...blog].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  )

export const getArticlesByCategory = (category: ArticleCategory): BlogArticle[] =>
  getArticlesByDate().filter((article) => article.category === category)

export const getArticleCategories = (): ArticleCategory[] => {
  const categories = new Set(blog.map((article) => article.category))
  return [...categories]
}

export const getArticleDoctors = (article: BlogArticle): Doctor[] => {
  const ids = new Set<string>([
    ...(article.doctorIds ?? []),
    ...(article.authorDoctorId ? [article.authorDoctorId] : []),
  ])
  return [...ids]
    .map((id) => getDoctorById(id))
    .filter((doctor): doctor is Doctor => Boolean(doctor))
}

export const getArticleServices = (article: BlogArticle): Service[] =>
  (article.serviceIds ?? [])
    .map((id) => getServiceById(id))
    .filter((service): service is Service => Boolean(service))

export const getArticleClinics = (article: BlogArticle): Clinic[] =>
  (article.clinicIds ?? [])
    .map((id) => getClinicById(id))
    .filter((clinic): clinic is Clinic => Boolean(clinic))

export const getRelatedArticles = (
  article: BlogArticle,
  limit = 3,
): BlogArticle[] => {
  const scored = getArticlesByDate()
    .filter((candidate) => candidate.id !== article.id)
    .map((candidate) => {
      const sharedTags =
        candidate.tags?.filter((tag) => article.tags?.includes(tag)).length ?? 0
      const categoryMatch = candidate.category === article.category ? 2 : 0
      return { candidate, score: categoryMatch + sharedTags }
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      return (
        new Date(b.candidate.publishedAt).getTime() -
        new Date(a.candidate.publishedAt).getTime()
      )
    })

  return scored.slice(0, limit).map(({ candidate }) => candidate)
}

/** Resolve a bilingual value to a single locale (defaults to Hungarian). */
export const t = (value: Bilingual, locale: Locale = 'hu'): string =>
  value[locale]
