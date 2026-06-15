import type { Clinic, DayHours, TimeRange, Weekday } from './types'

const mapsLink = (query: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}`
const mapsEmbed = (query: string) => `${mapsLink(query)}&output=embed`

const WEEKDAYS: Weekday[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday']
const WEEKEND: Weekday[] = ['saturday', 'sunday']

/** Build a weekly schedule from weekday ranges + optional weekend overrides. */
function buildSchedule(
  weekdayRanges: TimeRange[],
  overrides: Partial<Record<Weekday, TimeRange[]>> = {},
): DayHours[] {
  const allDays: Weekday[] = [...WEEKDAYS, ...WEEKEND]
  return allDays.map((day) => {
    const ranges = overrides[day] ?? (WEEKDAYS.includes(day) ? weekdayRanges : [])
    return { day, closed: ranges.length === 0, ranges }
  })
}

export const clinics: Clinic[] = [
  {
    id: 'nogradi-17',
    slug: 'nogradi-matyas-utca-17',
    name: 'Net Vet — Nógrádi Mátyás utca 17',
    role: {
      hu: 'Ambuláns alapellátási központ és CT',
      en: 'Primary care & diagnostics center (CT)',
    },
    description: {
      hu: 'Ambuláns alapellátási központunk, ahol főként a hirtelen jelentkező (akut) és traumás eseteket látjuk el. Az új épületben kapott helyet a CT-készülék; itt érhető el a szemészeti és ortopédiai alapellátás is.',
      en: 'Our ambulatory primary-care center, focused on acute and trauma cases. The new building houses the CT scanner; basic ophthalmology and orthopedic care are also available here.',
    },
    address: {
      street: 'Nógrádi Mátyás utca 17',
      city: 'Debrecen',
      postalCode: '4034',
      countryCode: 'HU',
      country: 'Hungary',
      formatted: 'Nógrádi Mátyás utca 17, 4034 Debrecen, Hungary',
    },
    website: 'https://www.netvet.hu',
    mapEmbedUrl: mapsEmbed('Nógrádi Mátyás utca 17, 4034 Debrecen'),
    mapLink: mapsLink('Nógrádi Mátyás utca 17, 4034 Debrecen'),
    contacts: [
      {
        type: 'phone',
        value: '+36 52 531 663',
        href: 'tel:+3652531663',
        primary: true,
      },
      { type: 'email', value: 'netvetkft@gmail.com', href: 'mailto:netvetkft@gmail.com' },
      {
        type: 'email',
        value: 'netvetkftidopont@gmail.com',
        href: 'mailto:netvetkftidopont@gmail.com',
        label: { hu: 'Időpontkérés', en: 'Appointments' },
      },
      {
        type: 'emergency',
        value: '+36 30 565 9255',
        href: 'tel:+36305659255',
        label: { hu: 'Ügyelet', en: 'Out-of-hours' },
      },
    ],
    hours: {
      schedule: buildSchedule([{ open: '09:00', close: '19:00' }], {
        saturday: [{ open: '09:00', close: '12:00' }],
      }),
      note: {
        hu: 'Időpont kérése ajánlott.',
        en: 'Appointment recommended.',
      },
    },
    appointmentEmail: 'netvetkftidopont@gmail.com',
    doctorIds: ['dr-nagy-zsolt', 'dr-toldi-eva', 'dr-makszin-vivien'],
    serviceIds: [
      'vaccination',
      'neutering',
      'imaging-diagnostics',
      'primary-acute-care',
      'pet-grooming',
    ],
    equipmentIds: ['ct', 'xray', 'ophthalmic-instruments'],
    facilityIds: ['nogradi-17-primary'],
  },
  {
    id: 'nogradi-22',
    slug: 'nogradi-matyas-utca-22',
    name: 'Net Vet — Nógrádi Mátyás utca 22',
    role: {
      hu: 'Lágysebészet, ultrahang és onkológia',
      en: 'Surgery, ultrasound & oncology unit',
    },
    description: {
      hu: 'A 17-es számmal szemben található részleg, ahol a lágysebészeti műtő, az ultrahang szakrendelés, az onkológiai kezelő és a CT-készülék kapott helyet.',
      en: 'Located across the street from no. 17, this unit houses the soft-tissue surgery suite, the ultrasound specialty room, the oncology treatment room, and a CT scanner.',
    },
    address: {
      street: 'Nógrádi Mátyás utca 22',
      city: 'Debrecen',
      postalCode: '4034',
      countryCode: 'HU',
      country: 'Hungary',
      formatted: 'Nógrádi Mátyás utca 22, 4034 Debrecen, Hungary',
    },
    website: 'https://www.netvet.hu',
    mapEmbedUrl: mapsEmbed('Nógrádi Mátyás utca 22, 4034 Debrecen'),
    mapLink: mapsLink('Nógrádi Mátyás utca 22, 4034 Debrecen'),
    contacts: [
      {
        type: 'phone',
        value: '+36 52 531 663',
        href: 'tel:+3652531663',
        primary: true,
      },
      { type: 'email', value: 'netvetkft@gmail.com', href: 'mailto:netvetkft@gmail.com' },
      {
        type: 'emergency',
        value: '+36 30 565 9255',
        href: 'tel:+36305659255',
        label: { hu: 'Ügyelet', en: 'Out-of-hours' },
      },
    ],
    hours: {
      schedule: buildSchedule([{ open: '09:00', close: '19:00' }], {
        saturday: [{ open: '09:00', close: '12:00' }],
      }),
      note: {
        hu: 'Műtéti és szakrendelési időpontok egyeztetés szerint.',
        en: 'Surgical and specialty slots by arrangement.',
      },
    },
    appointmentEmail: 'netvetkftidopont@gmail.com',
    doctorIds: ['dr-krizsan-janos', 'dr-nagy-zsolt'],
    serviceIds: [
      'soft-tissue-surgery',
      'oncology',
      'imaging-diagnostics',
      'neutering',
    ],
    equipmentIds: ['ct', 'ultrasound', 'xray'],
    facilityIds: ['nogradi-22-surgery'],
  },
  {
    id: 'lehel-20',
    slug: 'lehel-utca-20',
    name: 'Net Vet — Lehel utca 20',
    role: {
      hu: 'Szakrendelő: ortopédia, szemészet, fogászat + petshop',
      en: 'Specialty clinic: orthopedics, ophthalmology, dentistry + pet shop',
    },
    description: {
      hu: 'A Lehel utcai részlegen az ortopédiai, szemészeti és fogászati szakellátás zajlik, ahol petshop és recepció is működik.',
      en: 'The Lehel street unit provides specialty orthopedic, ophthalmic, and dental care, with an on-site pet shop and reception.',
    },
    address: {
      street: 'Lehel utca 20',
      city: 'Debrecen',
      postalCode: '4032',
      countryCode: 'HU',
      country: 'Hungary',
      formatted: 'Lehel utca 20, 4032 Debrecen, Hungary',
    },
    website: 'https://netvetlehel.hu',
    mapEmbedUrl: mapsEmbed('Lehel utca 20, 4032 Debrecen'),
    mapLink: mapsLink('Lehel utca 20, 4032 Debrecen'),
    directions: {
      hu: 'Autóval a Thomas Mann utca felől közelíthető meg, a Jerikó–Lehel utca sarkán lévő tömbház földszinti üzletében. A környező utcákban ingyenes parkolóhelyek állnak rendelkezésre. Tömegközlekedéssel a 2-es villamos „DAB székház” megállója a legközelebbi.',
      en: 'Reachable by car from Thomas Mann street, in the ground-floor unit of the apartment block on the Jerikó–Lehel street corner. Free parking is available in the surrounding streets. By public transport, the nearest stop is tram 2 “DAB székház”.',
    },
    contacts: [
      {
        type: 'phone',
        value: '+36 52 501 694',
        href: 'tel:+3652501694',
        label: { hu: 'Petshop / recepció', en: 'Pet shop / reception' },
        primary: true,
      },
      {
        type: 'email',
        value: 'netvetlehel@gmail.com',
        href: 'mailto:netvetlehel@gmail.com',
      },
      {
        type: 'emergency',
        value: '+36 30 565 9255',
        href: 'tel:+36305659255',
        label: { hu: 'Ügyelet', en: 'Out-of-hours' },
      },
    ],
    hours: {
      schedule: buildSchedule([{ open: '09:00', close: '16:00' }]),
      note: {
        hu: 'A rendelési idő orvosonként eltérhet; szakellátáshoz időpont szükséges.',
        en: 'Consulting hours vary by doctor; an appointment is required for specialty care.',
      },
    },
    appointmentEmail: 'netvetlehel@gmail.com',
    doctorIds: ['dr-nagy-otilia', 'dr-torok-viktor'],
    serviceIds: ['orthopedics', 'ophthalmology', 'dentistry', 'pet-shop'],
    equipmentIds: ['xray', 'dental-xray', 'ophthalmic-instruments'],
    facilityIds: ['lehel-20-specialty', 'lehel-20-petshop'],
  },
]
