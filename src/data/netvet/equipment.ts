import type { Equipment } from './types'

/** Notable medical equipment available across the clinics. */
export const equipment: Equipment[] = [
  {
    id: 'ct',
    slug: 'ct-keszulek',
    name: { hu: 'CT-készülék', en: 'CT scanner' },
    description: {
      hu: 'Saját CT-készülékünk a Nógrádi Mátyás utcai épületekben, amely a feltárás nélküli, részletes vizsgálatokat teszi lehetővé.',
      en: 'Our own CT scanner at the Nógrádi Mátyás street buildings enables detailed, non-invasive examinations.',
    },
    category: 'imaging',
    clinicIds: ['nogradi-17', 'nogradi-22'],
  },
  {
    id: 'ultrasound',
    slug: 'ultrahang',
    name: { hu: 'Ultrahang', en: 'Ultrasound' },
    description: {
      hu: 'Ultrahang szakrendelés a lágyrészek és hasi szervek vizsgálatára.',
      en: 'Ultrasound diagnostics for soft tissues and abdominal organs.',
    },
    category: 'imaging',
    clinicIds: ['nogradi-22'],
  },
  {
    id: 'xray',
    slug: 'rontgen',
    name: { hu: 'Röntgen', en: 'X-ray (radiography)' },
    description: {
      hu: 'Röntgendiagnosztika a csontok és belső szervek vizsgálatára.',
      en: 'Radiographic diagnostics for bones and internal organs.',
    },
    category: 'imaging',
    clinicIds: ['nogradi-17', 'nogradi-22', 'lehel-20'],
  },
  {
    id: 'dental-xray',
    slug: 'fogaszati-rontgen',
    name: { hu: 'Fogászati röntgen', en: 'Dental X-ray' },
    description: {
      hu: 'Fogászati röntgen a fogak és a fog alatti struktúrák pontos vizsgálatára.',
      en: 'Dental radiography for precise assessment of teeth and sub-gingival structures.',
    },
    category: 'dental',
    clinicIds: ['lehel-20'],
  },
  {
    id: 'ophthalmic-instruments',
    slug: 'szemeszeti-muszerek',
    name: { hu: 'Szemészeti műszerek', en: 'Ophthalmic instruments' },
    description: {
      hu: 'Szemészeti műszeres kivizsgálásokhoz és fluoreszcein festékes szaruhártya-vizsgálathoz használt eszközök.',
      en: 'Instruments used for ophthalmic diagnostics and fluorescein corneal staining.',
    },
    category: 'diagnostic',
    clinicIds: ['lehel-20', 'nogradi-17'],
  },
]
