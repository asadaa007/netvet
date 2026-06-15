import type { Facility } from './types'

/** Physical facilities / units within each clinic location. */
export const facilities: Facility[] = [
  {
    id: 'nogradi-17-primary',
    slug: 'nogradi-17-alapellatas',
    name: {
      hu: 'Ambuláns alapellátási központ',
      en: 'Ambulatory primary-care center',
    },
    description: {
      hu: 'Az alapellátás központja, ahol az akut és traumás eseteket látjuk el, és ahol az új épületben a CT-készülék is helyet kapott.',
      en: 'The hub of primary care for acute and trauma cases, whose new building also houses the CT scanner.',
    },
    clinicId: 'nogradi-17',
    features: [
      { hu: 'Recepció és váróterem', en: 'Reception & waiting area' },
      { hu: 'Vizsgálók', en: 'Examination rooms' },
      { hu: 'CT épület', en: 'CT building' },
    ],
  },
  {
    id: 'nogradi-22-surgery',
    slug: 'nogradi-22-sebeszet',
    name: {
      hu: 'Sebészeti és képalkotó részleg',
      en: 'Surgery & imaging unit',
    },
    description: {
      hu: 'A lágysebészeti műtő, ultrahang szakrendelés, onkológiai kezelő és CT egy helyen, a 17-es számmal szemben.',
      en: 'Soft-tissue surgery suite, ultrasound room, oncology unit, and CT in one place, across from no. 17.',
    },
    clinicId: 'nogradi-22',
    features: [
      { hu: 'Lágysebészeti műtő', en: 'Soft-tissue surgical suite' },
      { hu: 'Ultrahang szakrendelő', en: 'Ultrasound room' },
      { hu: 'Onkológiai kezelő', en: 'Oncology treatment room' },
      { hu: 'CT-készülék', en: 'CT scanner' },
    ],
  },
  {
    id: 'lehel-20-specialty',
    slug: 'lehel-20-szakrendelo',
    name: {
      hu: 'Ortopédiai, szemészeti és fogászati szakrendelő',
      en: 'Orthopedic, ophthalmic & dental specialty clinic',
    },
    description: {
      hu: 'Kifejezetten az ortopédiai, szemészeti és fogászati szakterületek igényeire kialakított rendelőintézet.',
      en: 'A clinic purpose-built for orthopedic, ophthalmic, and dental specialty needs.',
    },
    clinicId: 'lehel-20',
    features: [
      { hu: 'Ortopédiai rendelő', en: 'Orthopedics room' },
      { hu: 'Szemészeti rendelő', en: 'Ophthalmology room' },
      { hu: 'Fogászati rendelő', en: 'Dentistry room' },
    ],
  },
  {
    id: 'lehel-20-petshop',
    slug: 'lehel-20-petshop',
    name: { hu: 'Petshop és recepció', en: 'Pet shop & reception' },
    description: {
      hu: 'A szakrendelővel egy helyen működő petshop és recepció, a környező utcákban ingyenes parkolással.',
      en: 'An on-site pet shop and reception, with free parking in the surrounding streets.',
    },
    clinicId: 'lehel-20',
    features: [
      { hu: 'Állateledel és kiegészítők', en: 'Pet food & accessories' },
      { hu: 'Ingyenes parkolás a közelben', en: 'Free parking nearby' },
    ],
  },
]
