import { siteConfig, openingHours } from '@/config/site'
import { siteImages } from '@/config/images'
import type { Faq as NetvetFaq } from '@/data/netvet/types'
import { t } from '@/data/netvet'
import type { Faq } from '@/types'

/** VeterinaryCare LocalBusiness schema for rich search results. */
export function veterinaryBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'VeterinaryCare',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: `${siteConfig.url}${siteImages.hero}`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    openingHoursSpecification: openingHours
      .filter((h) => h.hours.toLowerCase() !== 'closed')
      .map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.day,
        description: h.hours,
      })),
  }
}

/** Physician / veterinarian profile for doctor pages. */
export function physicianSchema(
  doctor: {
    name: string
    role: string
    bio?: string
    image?: string
    phone?: string
    email?: string
  },
  profilePath: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: doctor.name,
    description: doctor.bio,
    image: doctor.image ? `${siteConfig.url}${doctor.image}` : undefined,
    url: `${siteConfig.url}${profilePath}`,
    jobTitle: doctor.role,
    telephone: doctor.phone,
    email: doctor.email,
    parentOrganization: {
      '@type': 'VeterinaryCare',
      name: siteConfig.name,
      url: siteConfig.url,
    },
  }
}

/** BlogPosting schema for news / knowledge articles. */
export function articleSchema(article: {
  title: string
  description: string
  path: string
  publishedAt: string
  updatedAt?: string
  authorName: string
  image?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    url: `${siteConfig.url}${article.path}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: {
      '@type': 'Organization',
      name: article.authorName,
      url: siteConfig.url,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    image: article.image ? `${siteConfig.url}${article.image}` : undefined,
    mainEntityOfPage: `${siteConfig.url}${article.path}`,
  }
}

/** Veterinary service detail schema. */
export function veterinaryServiceSchema(service: {
  name: string
  description: string
  path: string
  category: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: `${siteConfig.url}${service.path}`,
    serviceType: service.category,
    areaServed: siteConfig.address.city,
    provider: {
      '@type': 'VeterinaryCare',
      name: siteConfig.name,
      url: siteConfig.url,
      telephone: siteConfig.phone,
    },
  }
}

/** Medical equipment detail schema. */
export function medicalEquipmentSchema(item: {
  name: string
  description: string
  path: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalDevice',
    name: item.name,
    description: item.description,
    url: `${siteConfig.url}${item.path}`,
    manufacturer: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
  }
}

/** Image gallery schema for the photo archive page. */
export function gallerySchema(gallery: {
  name: string
  description: string
  path: string
  items: { src: string; caption: string }[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: gallery.name,
    description: gallery.description,
    url: `${siteConfig.url}${gallery.path}`,
    associatedMedia: gallery.items.map((item) => ({
      '@type': 'ImageObject',
      contentUrl: `${siteConfig.url}${item.src}`,
      caption: item.caption,
    })),
  }
}
/** Facility / clinical unit detail schema. */
export function facilitySchema(facility: {
  name: string
  description: string
  path: string
  image?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: facility.name,
    description: facility.description,
    url: `${siteConfig.url}${facility.path}`,
    image: facility.image ? `${siteConfig.url}${facility.image}` : undefined,
    containedInPlace: {
      '@type': 'VeterinaryCare',
      name: siteConfig.name,
      url: siteConfig.url,
    },
  }
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === '/' ? '' : item.path}`,
    })),
  }
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

/** FAQ schema from bilingual netvet records (defaults to Hungarian). */
export function faqSchemaFromNetvet(
  faqs: NetvetFaq[],
  locale: 'hu' | 'en' = 'hu',
) {
  return faqSchema(
    faqs.map((faq) => ({
      question: t(faq.question, locale),
      answer: t(faq.answer, locale),
    })),
  )
}
