import type { Service } from './types'

/**
 * Real service catalog for Net Vet Kft., grouped implicitly by `category` and
 * mapped to the clinic(s) that provide each one. Specialty services are linked
 * to the responsible doctor.
 */
export const services: Service[] = [
  // ── General / primary care (Nógrádi) ──────────────────────────────
  {
    id: 'vaccination',
    slug: 'megelozo-vakcinazasok',
    category: 'general',
    name: { hu: 'Megelőző vakcinázások', en: 'Preventive vaccinations' },
    summary: {
      hu: 'A fertőző betegségek elleni immunizálás kedvenceink egészségének megőrzéséhez.',
      en: 'Immunization against infectious diseases to protect your pet’s health.',
    },
    description: {
      hu: 'Kedvenceink egészségének megőrzéséhez alapvető fontosságú a fertőző betegségek elleni immunizálás. Egyénre szabott vakcinázási rendet állítunk össze kutyák és macskák számára.',
      en: 'Immunization against infectious diseases is fundamental to protecting your pet’s health. We build a tailored vaccination schedule for dogs and cats.',
    },
    species: ['dog', 'cat'],
    clinicIds: ['nogradi-17'],
    doctorIds: ['dr-nagy-zsolt'],
    appointmentRequired: false,
    featured: true,
  },
  {
    id: 'neutering',
    slug: 'ivartalanitas',
    category: 'surgery',
    name: { hu: 'Ivartalanítás', en: 'Spaying & neutering' },
    summary: {
      hu: 'A felelős kutya- és macskatartás egyik alappillére.',
      en: 'A cornerstone of responsible dog and cat ownership.',
    },
    description: {
      hu: 'A felelősségtudatos kutya-, és macskatartás egyik alappillére az ivartalanítás, amelyet ellenőrzött műtéti körülmények között végzünk.',
      en: 'Spaying and neutering is a cornerstone of responsible dog and cat ownership, performed under controlled surgical conditions.',
    },
    species: ['dog', 'cat'],
    clinicIds: ['nogradi-17', 'nogradi-22'],
    doctorIds: ['dr-nagy-zsolt', 'dr-krizsan-janos'],
    appointmentRequired: true,
    featured: true,
  },
  {
    id: 'imaging-diagnostics',
    slug: 'kepalkoto-diagnosztika',
    category: 'diagnostics',
    name: { hu: 'Képalkotó diagnosztika', en: 'Imaging diagnostics' },
    summary: {
      hu: 'A kívánt terület feltárás nélkül vizsgálható korszerű képalkotással.',
      en: 'Examine the target area non-invasively with modern imaging.',
    },
    description: {
      hu: 'A képalkotó diagnosztikai eszközöknek köszönhetően feltárás nélkül vizsgálható a kívánt terület. Saját CT-, ultrahang- és röntgenkészülékkel dolgozunk.',
      en: 'Imaging diagnostics allow us to examine the target area non-invasively. We work with our own CT, ultrasound, and X-ray equipment.',
    },
    procedures: [
      { name: { hu: 'CT vizsgálat', en: 'CT scan' } },
      { name: { hu: 'Ultrahang', en: 'Ultrasound' } },
      { name: { hu: 'Röntgen', en: 'X-ray (radiography)' } },
    ],
    clinicIds: ['nogradi-17', 'nogradi-22'],
    doctorIds: ['dr-toldi-eva'],
    appointmentRequired: true,
    featured: true,
  },
  {
    id: 'soft-tissue-surgery',
    slug: 'lagysebeszet',
    category: 'surgery',
    name: { hu: 'Lágysebészet', en: 'Soft-tissue surgery' },
    summary: {
      hu: 'Lágysebészeti beavatkozások korszerű műtőben.',
      en: 'Soft-tissue procedures in a modern surgical suite.',
    },
    description: {
      hu: 'A Nógrádi Mátyás utca 22. szám alatti lágysebészeti műtőnkben végezzük a lágyrészeket érintő műtéti beavatkozásokat.',
      en: 'Soft-tissue surgical procedures are performed in our dedicated surgery suite at Nógrádi Mátyás utca 22.',
    },
    clinicIds: ['nogradi-22'],
    doctorIds: ['dr-nagy-zsolt', 'dr-krizsan-janos'],
    appointmentRequired: true,
  },
  {
    id: 'oncology',
    slug: 'onkologia',
    category: 'oncology',
    name: { hu: 'Onkológia', en: 'Oncology' },
    summary: {
      hu: 'Daganatos megbetegedések vizsgálata és kezelése.',
      en: 'Diagnosis and treatment of tumors and cancer.',
    },
    description: {
      hu: 'Onkológiai kezelőnkben a daganatos megbetegedések diagnosztikájával és kezelésével foglalkozunk.',
      en: 'Our oncology unit focuses on the diagnosis and treatment of tumors and cancer.',
    },
    clinicIds: ['nogradi-22'],
    doctorIds: ['dr-krizsan-janos'],
    appointmentRequired: true,
  },
  {
    id: 'primary-acute-care',
    slug: 'alapellatas-akut',
    category: 'general',
    name: { hu: 'Alapellátás és akut esetek', en: 'Primary & acute care' },
    summary: {
      hu: 'Ambuláns betegellátás, főként akut és traumás esetekre.',
      en: 'Ambulatory care, focused on acute and trauma cases.',
    },
    description: {
      hu: 'Ambuláns betegellátásunk keretében főként a hirtelen jelentkező (akut), traumás (balesetes) vagy egyéb panaszokkal érkező pácienseket fogadjuk, beleértve a szemészeti és ortopédiai alapellátást.',
      en: 'Our ambulatory service mainly receives acute, trauma, and other urgent cases, including basic ophthalmology and orthopedic care.',
    },
    procedures: [
      {
        name: {
          hu: 'Alapfokú sántasági és neurológiai vizsgálat',
          en: 'Basic lameness & neurological exam',
        },
      },
      {
        name: {
          hu: 'Szemészeti alapellátás (kötőhártya, szaruhártya, fluoreszcein teszt)',
          en: 'Basic ophthalmology (conjunctiva, cornea, fluorescein staining)',
        },
      },
      { name: { hu: 'Röntgen és CT vizsgálat', en: 'X-ray & CT examination' } },
    ],
    clinicIds: ['nogradi-17'],
    doctorIds: ['dr-nagy-zsolt', 'dr-krizsan-janos'],
    appointmentRequired: false,
  },
  {
    id: 'pet-grooming',
    slug: 'allat-kozmetika',
    category: 'grooming',
    name: { hu: 'Állatkozmetika', en: 'Pet grooming' },
    summary: {
      hu: 'Szakszerű kutya- és macskakozmetika.',
      en: 'Professional dog and cat grooming.',
    },
    description: {
      hu: 'Állatkozmetikai szolgáltatásunk keretében szakszerű ápolást biztosítunk kedvencének.',
      en: 'Our grooming service provides professional coat and hygiene care for your pet.',
    },
    species: ['dog', 'cat'],
    clinicIds: ['nogradi-17'],
    appointmentRequired: true,
  },
  {
    id: 'pet-shop',
    slug: 'petshop',
    category: 'retail',
    name: { hu: 'Petshop', en: 'Pet shop' },
    summary: {
      hu: 'Állateledel és kiegészítők széles választéka.',
      en: 'A wide range of pet food and accessories.',
    },
    description: {
      hu: 'A Lehel utcai részlegen működő petshopunkban termékek széles választékát kínáljuk kedvence számára.',
      en: 'Our pet shop at the Lehel street unit offers a wide range of products for your companion.',
    },
    clinicIds: ['lehel-20'],
    appointmentRequired: false,
  },

  // ── Specialty (Lehel street) ──────────────────────────────────────
  {
    id: 'orthopedics',
    slug: 'ortopedia',
    category: 'orthopedics',
    name: { hu: 'Ortopédia', en: 'Orthopedics' },
    summary: {
      hu: 'Mozgásszervi vizsgálatok és műtétek, gerincsebészet.',
      en: 'Musculoskeletal exams and surgery, including spinal surgery.',
    },
    description: {
      hu: 'Ortopédiai szakrendelésünkön a mozgásszervi panaszok kivizsgálását és kezelését végezzük, a vizsgálattól a műtétig.',
      en: 'Our orthopedic clinic handles the investigation and treatment of musculoskeletal complaints, from examination to surgery.',
    },
    procedures: [
      { name: { hu: 'Ortopédiai vizsgálat', en: 'Orthopedic examination' } },
      { name: { hu: 'Ortopédiai műtétek', en: 'Orthopedic surgery' } },
      { name: { hu: 'CT vizsgálat, gerincsebészet', en: 'CT scan & spinal surgery' } },
      { name: { hu: 'Röntgen diagnosztika', en: 'X-ray diagnostics' } },
      { name: { hu: 'Térdízületi problémák', en: 'Stifle (knee) joint problems' } },
      { name: { hu: 'Kiegészítő terápiák', en: 'Complementary therapies' } },
    ],
    clinicIds: ['lehel-20'],
    doctorIds: ['dr-torok-viktor'],
    appointmentRequired: true,
    featured: true,
  },
  {
    id: 'ophthalmology',
    slug: 'szemeszet',
    category: 'ophthalmology',
    name: { hu: 'Szemészet', en: 'Ophthalmology' },
    summary: {
      hu: 'Szemészeti vizsgálatok, műszeres kivizsgálás és műtétek.',
      en: 'Eye examinations, instrument diagnostics, and surgery.',
    },
    description: {
      hu: 'Szemészeti szakrendelésünkön az alapvizsgálatoktól a műszeres kivizsgáláson át a műtétekig nyújtunk ellátást.',
      en: 'Our ophthalmology clinic provides care from basic examinations through instrument-based diagnostics to surgery.',
    },
    procedures: [
      { name: { hu: 'Szemészeti alapvizsgálat', en: 'Basic ophthalmic examination' } },
      {
        name: {
          hu: 'Szemészeti műszeres kivizsgálások',
          en: 'Instrument-based ophthalmic diagnostics',
        },
      },
      { name: { hu: 'Szemészeti műtétek', en: 'Ophthalmic surgery' } },
    ],
    clinicIds: ['lehel-20'],
    doctorIds: ['dr-nagy-otilia'],
    appointmentRequired: true,
    featured: true,
  },
  {
    id: 'dentistry',
    slug: 'fogaszat',
    category: 'dentistry',
    name: { hu: 'Fogászat', en: 'Dentistry' },
    summary: {
      hu: 'Fogászati vizsgálat, fogászati röntgen és műtétek.',
      en: 'Dental examination, dental X-ray, and surgery.',
    },
    description: {
      hu: 'Fogászati szakrendelésünkön a teljes körű szájüregi ellátást biztosítjuk, fogászati röntgennel támogatva.',
      en: 'Our dental clinic provides comprehensive oral care, supported by dental radiography.',
    },
    procedures: [
      { name: { hu: 'Fogászati vizsgálat', en: 'Dental examination' } },
      { name: { hu: 'Fogászati röntgen', en: 'Dental X-ray' } },
      { name: { hu: 'Fogászati műtétek', en: 'Dental surgery' } },
    ],
    clinicIds: ['lehel-20'],
    doctorIds: ['dr-nagy-otilia'],
    appointmentRequired: true,
    featured: true,
  },
]
