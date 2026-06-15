/**
 * Central business configuration. Editing the clinic's contact details,
 * hours, or links here updates them everywhere (header, footer, contact page,
 * and structured data) — no duplicated content.
 *
 * Real data: Net Vet Kft., Debrecen, Hungary. The primary location below is the
 * Nógrádi Mátyás utca 17 ambulatory clinic; the surgery unit (Nógrádi 22) and
 * specialty clinic (Lehel 20) are documented in the page content.
 */

export type NavLink = {
  label: string
  href: string
}

export type SocialLink = {
  label: string
  href: string
}

export type OpeningHour = {
  day: string
  hours: string
}

export const siteConfig = {
  name: 'Net Vet Kft.',
  shortName: 'Net Vet',
  tagline: '45 years of compassionate veterinary care in Debrecen.',
  description:
    'Net Vet Kft. is a family-run veterinary clinic in Debrecen with over 45 years of experience, offering primary care, surgery, oncology, and specialty orthopedic, ophthalmic, and dental care with modern imaging diagnostics.',
  url: 'https://www.netvet.hu',
  email: 'netvetkft@gmail.com',
  emails: {
    general: 'netvetkft@gmail.com',
    appointments: 'netvetkftidopont@gmail.com',
    specialty: 'netvetlehel@gmail.com',
  },
  petShopPhone: '+36 52 501 694',
  petShopPhoneHref: 'tel:+3652501694',
  privacyPolicyUrl: 'https://www.netvet.hu/adatvedelem',
  phone: '+36 52 531 663',
  phoneHref: 'tel:+3652531663',
  emergencyPhone: '+36 30 565 9255',
  emergencyPhoneHref: 'tel:+36305659255',
  address: {
    street: 'Nógrádi Mátyás utca 17',
    city: 'Debrecen',
    region: '',
    postalCode: '4034',
    country: 'HU',
    full: 'Nógrádi Mátyás utca 17, 4034 Debrecen, Hungary',
  },
  geo: {
    // Approximate (Debrecen); verify exact coordinates before launch.
    latitude: 47.5316,
    longitude: 21.6273,
  },
  mapEmbedUrl:
    'https://www.google.com/maps?q=N%C3%B3gr%C3%A1di%20M%C3%A1ty%C3%A1s%20utca%2017%2C%204034%20Debrecen&output=embed',
  mapsLink:
    'https://www.google.com/maps?q=N%C3%B3gr%C3%A1di%20M%C3%A1ty%C3%A1s%20utca%2017%2C%204034%20Debrecen',
} as const

export const mainNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Our Team', href: '/team' },
  { label: 'Contact', href: '/contact' },
]

// The clinic does not currently publish official social media profiles.
export const socialLinks: SocialLink[] = []

export const openingHours: OpeningHour[] = [
  { day: 'Monday – Friday', hours: '9:00 AM – 7:00 PM' },
  { day: 'Saturday', hours: '9:00 AM – 12:00 PM' },
  { day: 'Sunday', hours: 'Closed' },
]
