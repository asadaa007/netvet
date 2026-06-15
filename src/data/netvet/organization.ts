import type { OrganizationInfo } from './types'

/**
 * Top-level business identity & contact information for Net Vet Kft.
 * Sourced from netvet.hu and netvetlehel.hu (Debrecen, Hungary).
 */
export const organization: OrganizationInfo = {
  legalName: 'Net Vet Kft.',
  brandName: 'Net Vet',
  // Derived from the clinic's stated "45 years" of continuous operation.
  foundedYear: 1981,
  yearsOfService: 45,
  tagline: {
    hu: '45 éve az állatokért',
    en: '45 years caring for animals',
  },
  description: {
    hu: 'A Net Vet Kft. több mint 45 éves múlttal rendelkező, családi alapokon működő állatorvosi rendelőintézet Debrecenben, amely három telephelyen nyújt alap- és szakellátást, korszerű képalkotó diagnosztikával.',
    en: 'Net Vet Kft. is a family-run veterinary clinic in Debrecen with more than 45 years of history, providing primary and specialty care across three locations with modern imaging diagnostics.',
  },
  city: 'Debrecen',
  country: 'Hungary',
  countryCode: 'HU',
  primaryPhone: '+36 52 531 663',
  primaryPhoneHref: 'tel:+3652531663',
  emergencyPhone: '+36 30 565 9255',
  emergencyPhoneHref: 'tel:+36305659255',
  emails: [
    {
      label: { hu: 'Általános', en: 'General' },
      value: 'netvetkft@gmail.com',
    },
    {
      label: { hu: 'Időpontkérés (alapellátás)', en: 'Appointments (primary care)' },
      value: 'netvetkftidopont@gmail.com',
    },
    {
      label: { hu: 'Szakrendelés (Lehel utca)', en: 'Specialty clinic (Lehel street)' },
      value: 'netvetlehel@gmail.com',
    },
  ],
  websites: ['https://www.netvet.hu', 'https://netvetlehel.hu'],
  copyright: '© 2024 Net Vet Kft.',
  // No official social profiles are published on the current websites.
  social: [],
}
