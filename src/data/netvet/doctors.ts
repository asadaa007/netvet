import { siteImages } from '@/config/images'
import type { Doctor, DayHours, Weekday } from './types'

const WEEKDAYS: Weekday[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday']

function weekdaySchedule(open: string, close: string): DayHours[] {
  const all: Weekday[] = [...WEEKDAYS, 'saturday', 'sunday']
  return all.map((day) => {
    const isWeekday = WEEKDAYS.includes(day)
    return {
      day,
      closed: !isWeekday,
      ranges: isWeekday ? [{ open, close }] : [],
    }
  })
}

/**
 * Named veterinarians across all three Net Vet clinics.
 * Bios and quotes are grounded in published site content and the asset recovery
 * roster — not fabricated marketing copy.
 */
export const doctors: Doctor[] = [
  {
    id: 'dr-nagy-zsolt',
    slug: 'dr-nagy-zsolt',
    name: 'Dr. Nagy Zsolt',
    title: 'Dr.',
    specialties: ['surgery', 'general'],
    specialtyLabel: {
      hu: 'Ügyvezető · lágysebészet',
      en: 'Managing Director · Soft-Tissue Surgery',
    },
    role: {
      hu: 'Ügyvezető · lágysebészet',
      en: 'Managing Director · Soft-Tissue Surgery',
    },
    credentials: { hu: 'állatorvos', en: 'DVM' },
    clinicId: 'nogradi-17',
    contacts: [
      { type: 'phone', value: '+36 52 531 663', href: 'tel:+3652531663', primary: true },
      { type: 'email', value: 'netvetkft@gmail.com', href: 'mailto:netvetkft@gmail.com' },
    ],
    bio: {
      hu: 'Dr. Nagy Zsolt 2003-ban apjával, Dr. Nagy Elekkel együtt alapította a Net Vet Kft.-t, és az intézmény folyamatos fejlesztését vezeti. Célja a család szakmai és emberi megközelítésének megőrzése, miközben bővíti a modern diagnosztikát és sebészeti ellátást Debrecenben.',
      en: 'Dr. Nagy Zsolt co-founded Net Vet Kft. in 2003 with his father, Dr. Nagy Elek, and leads the institute\'s continuous development. He focuses on preserving the family\'s professional and human approach while expanding modern diagnostics and surgical care across Debrecen.',
    },
    focusAreas: [
      { hu: 'Vezetés', en: 'Leadership' },
      { hu: 'Lágysebészet', en: 'Soft-tissue surgery' },
      { hu: 'Intézményfejlesztés', en: 'Clinic development' },
    ],
    image: siteImages.team['dr-nagy-zsolt'],
    featured: true,
    quote: {
      hu: 'A Net Vet nem csupán munkahely — családi örökség, amit minden nap védelmezünk.',
      en: 'Net Vet is not just a workplace — it is a family legacy we protect every day.',
    },
  },
  {
    id: 'dr-toldi-eva',
    slug: 'dr-toldi-eva',
    name: 'Dr. Toldi Éva',
    title: 'Dr.',
    specialties: ['diagnostics', 'general'],
    specialtyLabel: {
      hu: 'Belsőmedicina · kardiológia · ultrahang',
      en: 'Internal Medicine · Cardiology · Ultrasound',
    },
    role: {
      hu: 'Belsőmedicina · kardiológia · ultrahang',
      en: 'Internal Medicine · Cardiology · Ultrasound',
    },
    credentials: {
      hu: 'állatorvos, kisállat-szakorvos',
      en: 'DVM, Small Animal Specialist',
    },
    clinicId: 'nogradi-17',
    contacts: [
      { type: 'phone', value: '+36 52 531 663', href: 'tel:+3652531663', primary: true },
      { type: 'email', value: 'netvetkft@gmail.com', href: 'mailto:netvetkft@gmail.com' },
    ],
    bio: {
      hu: 'Dr. Toldi Éva 2010-ben szerzett kisállat-szakorvosi diplomát, és a Net Vetnél vezeti a kardiológiai és ultrahang diagnosztikát, beleértve a többcsatornás EKG-t és a vérnyomás-monitorozást Samsung V8 ultrahangrendszerünkkel.',
      en: 'Dr. Toldi Éva earned her small animal specialist diploma in 2010 and leads cardiology and ultrasound diagnostics at Net Vet, including multi-channel ECG and blood pressure monitoring with our Samsung V8 ultrasound system.',
    },
    focusAreas: [
      { hu: 'Kardiológia', en: 'Cardiology' },
      { hu: 'Ultrahang', en: 'Ultrasound' },
      { hu: 'Belsőmedicina', en: 'Internal medicine' },
    ],
    image: siteImages.team['dr-toldi-eva'],
    featured: true,
    quote: {
      hu: 'A pontos képalkotás megmutatja azt, amit a vizsgálat önmagában nem — és hamarabb elindíthatjuk a megfelelő kezelést.',
      en: 'Accurate imaging lets us see what examination alone cannot — and start the right treatment sooner.',
    },
  },
  {
    id: 'dr-nagy-otilia',
    slug: 'dr-nagy-otilia',
    name: 'Dr. Nagy Otília',
    title: 'Dr.',
    specialties: ['ophthalmology', 'dentistry'],
    specialtyLabel: {
      hu: 'Szemészet és fogászat',
      en: 'Ophthalmology & Dentistry',
    },
    role: {
      hu: 'Szemészet és fogászat',
      en: 'Ophthalmology & Dentistry',
    },
    credentials: {
      hu: 'állatorvos, kisállat-szakorvos',
      en: 'DVM, Small Animal Specialist',
    },
    clinicId: 'lehel-20',
    hours: {
      schedule: weekdaySchedule('09:00', '15:00'),
    },
    consultingHours: {
      hu: 'H–P, 9:00–15:00',
      en: 'Mon–Fri, 9:00 AM – 3:00 PM',
    },
    contacts: [
      { type: 'mobile', value: '+36 30 235 1761', href: 'tel:+36302351761', primary: true },
      { type: 'email', value: 'netvetlehel@gmail.com', href: 'mailto:netvetlehel@gmail.com' },
    ],
    bio: {
      hu: 'Dr. Nagy Otília a Lehel utca 20. szakrendelő szemészeti és fogászati ellátását vezeti, az alapvizsgálatoktól a műszeres diagnosztikán át a műtétekig. Konzultáció hétfőtől péntekig, időpont egyeztetéssel.',
      en: 'Dr. Nagy Otília leads ophthalmic and dental care at our Lehel utca 20 specialty clinic, providing everything from basic eye and dental examinations to instrument diagnostics and surgery. Consultations Monday–Friday, by appointment.',
    },
    focusAreas: [
      { hu: 'Szemészet', en: 'Ophthalmology' },
      { hu: 'Fogászat', en: 'Dentistry' },
    ],
    image: siteImages.team['dr-nagy-otilia'],
    featured: true,
    quote: {
      hu: 'A szem- és fogászati panaszok gyakran rejtettek — a műszeres diagnosztika segít látni, mi történik valójában.',
      en: 'Eye and dental conditions are often hidden — instrument diagnostics help us see what is really going on.',
    },
  },
  {
    id: 'dr-torok-viktor',
    slug: 'dr-torok-viktor',
    name: 'Dr. Török Viktor',
    title: 'Dr.',
    specialties: ['orthopedics'],
    specialtyLabel: {
      hu: 'Ortopédia',
      en: 'Orthopedics',
    },
    role: { hu: 'Ortopédia', en: 'Orthopedics' },
    credentials: {
      hu: 'állatorvos · MKOE-tag 2014 óta',
      en: 'DVM · MKOE member since 2014',
    },
    clinicId: 'lehel-20',
    hours: {
      schedule: weekdaySchedule('09:00', '16:00'),
    },
    consultingHours: {
      hu: 'H–P, 9:00–16:00',
      en: 'Mon–Fri, 9:00 AM – 4:00 PM',
    },
    contacts: [
      { type: 'mobile', value: '+36 20 975 7974', href: 'tel:+36209757974', primary: true },
      { type: 'email', value: 'netvetlehel@gmail.com', href: 'mailto:netvetlehel@gmail.com' },
    ],
    bio: {
      hu: 'Dr. Török Viktor a Lehel utca 20. ortopédiai ellátását vezeti, a mozgásszervi panaszok kivizsgálásától a műtétekig, beleértve a CT-vezérelt gerincsebészeti beavatkozásokat. Konzultáció hétfőtől péntekig, időpont egyeztetéssel.',
      en: 'Dr. Török Viktor leads orthopedic care at our Lehel utca 20 specialty clinic, handling musculoskeletal complaints from examination through to surgery, including CT-guided spinal procedures. Consultations Monday–Friday, by appointment.',
    },
    focusAreas: [
      { hu: 'Ortopédia', en: 'Orthopedics' },
      { hu: 'Gerincsebészet', en: 'Spinal surgery' },
      { hu: 'Ízületi ellátás', en: 'Joint care' },
    ],
    image: siteImages.team['dr-torok-viktor'],
    featured: true,
    quote: {
      hu: 'A mozgásszervi problémákhoz először pontos diagnózis kell — ezért dolgozunk saját CT-vel, lépésekre a vizsgálótól.',
      en: 'Musculoskeletal problems need accurate diagnosis first — that is why we work with our own CT, steps from the exam room.',
    },
  },
  {
    id: 'dr-krizsan-janos',
    slug: 'dr-krizsan-janos',
    name: 'Dr. Krizsán János',
    title: 'Dr.',
    specialties: ['surgery', 'oncology', 'general'],
    specialtyLabel: {
      hu: 'Lágysebészet és onkológiai sebészet',
      en: 'Soft-Tissue & Oncologic Surgery',
    },
    role: {
      hu: 'Lágysebészet és onkológiai sebészet',
      en: 'Soft-Tissue & Oncologic Surgery',
    },
    credentials: {
      hu: 'állatorvos, kisállat-szakorvos',
      en: 'DVM, Small Animal Specialist',
    },
    clinicId: 'nogradi-22',
    contacts: [
      { type: 'phone', value: '+36 52 531 663', href: 'tel:+3652531663', primary: true },
      { type: 'email', value: 'netvetkft@gmail.com', href: 'mailto:netvetkft@gmail.com' },
    ],
    bio: {
      hu: 'Dr. Krizsán János a lágysebészeti és onkológiai sebészetre specializálódott, és a Net Vet ambuláns alapellátásának szervezését vezeti, szakképzett állatorvosi és asszisztensi csapattal a Nógrádi utcai rendelőkben.',
      en: 'Dr. Krizsán János specializes in soft-tissue and oncologic surgery and leads the organisation of Net Vet\'s ambulatory primary care, working with a skilled team of veterinarians and assistants across the Nógrádi street clinics.',
    },
    focusAreas: [
      { hu: 'Lágysebészet', en: 'Soft-tissue surgery' },
      { hu: 'Onkológiai sebészet', en: 'Oncologic surgery' },
      { hu: 'Alapellátás', en: 'Primary care' },
    ],
    image: siteImages.team['dr-krizsan-janos'],
  },
  {
    id: 'dr-makszin-vivien',
    slug: 'dr-makszin-vivien',
    name: 'Dr. Makszin Vivien',
    title: 'Dr.',
    specialties: ['general'],
    specialtyLabel: {
      hu: 'Egzotikus és kisemlősök',
      en: 'Exotic & Small Mammals',
    },
    role: { hu: 'Egzotikus és kisemlősök', en: 'Exotic & Small Mammals' },
    credentials: { hu: 'állatorvos', en: 'DVM' },
    clinicId: 'nogradi-17',
    contacts: [
      { type: 'phone', value: '+36 52 531 663', href: 'tel:+3652531663', primary: true },
      { type: 'email', value: 'netvetkft@gmail.com', href: 'mailto:netvetkft@gmail.com' },
    ],
    bio: {
      hu: 'Dr. Makszin Vivien kutyák és macskák mellett nyulakat, menyétákat, sünöket, rágcsálókat és hüllőket is ellát. Az egzotikus állattartóknak vizsgálatot, oltást, képalkotást és fajspecifikus sebészeti ellátást nyújt.',
      en: 'Dr. Makszin Vivien cares for dogs and cats alongside rabbits, ferrets, hedgehogs, rodents, and reptiles. She supports exotic pet owners with examinations, vaccination, imaging, and surgery tailored to each species.',
    },
    focusAreas: [
      { hu: 'Egzotikus állatok', en: 'Exotic animals' },
      { hu: 'Nyulak és rágcsálók', en: 'Rabbits & rodents' },
      { hu: 'Menyéták', en: 'Ferrets' },
    ],
    image: siteImages.team['dr-makszin-vivien'],
  },
]
