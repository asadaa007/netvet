import { siteImages } from '@/config/images'
import type { GalleryItem } from './types'

/**
 * Recovered Net Vet photography only — sourced from netvet.hu asset recovery.
 * Excludes stock/Unsplash imagery (e.g. homepage hero).
 */
export const galleryItems: GalleryItem[] = [
  // ── Clinics ───────────────────────────────────────────────────────
  {
    id: 'clinic-nogradi-17',
    category: 'clinics',
    src: siteImages.clinics['nogradi-17'],
    alt: {
      hu: 'Net Vet Kft. — Nógrádi Mátyás utca 17., Debrecen',
      en: 'Net Vet Kft. — Nógrádi Mátyás utca 17, Debrecen',
    },
    caption: {
      hu: 'Nógrádi Mátyás utca 17. — alapellátás és CT helyszín',
      en: 'Nógrádi Mátyás utca 17 — primary care & CT site',
    },
    clinicId: 'nogradi-17',
    serviceIds: ['primary-acute-care', 'imaging-diagnostics', 'vaccination'],
  },
  {
    id: 'clinic-nogradi-22',
    category: 'clinics',
    src: siteImages.clinics['nogradi-22'],
    alt: {
      hu: 'Net Vet Kft. — Nógrádi Mátyás utca 22., Debrecen',
      en: 'Net Vet Kft. — Nógrádi Mátyás utca 22, Debrecen',
    },
    caption: {
      hu: 'Nógrádi Mátyás utca 22. — sebészet és képalkotó részleg',
      en: 'Nógrádi Mátyás utca 22 — surgery & imaging unit',
    },
    clinicId: 'nogradi-22',
    serviceIds: ['soft-tissue-surgery', 'imaging-diagnostics', 'oncology'],
  },
  {
    id: 'clinic-lehel-20',
    category: 'clinics',
    src: siteImages.clinics['lehel-20'],
    alt: {
      hu: 'Net Vet Kft. — Lehel utca 20., Debrecen',
      en: 'Net Vet Kft. — Lehel utca 20, Debrecen',
    },
    caption: {
      hu: 'Lehel utca 20. — ortopédiai, szemészeti és fogászati szakrendelő',
      en: 'Lehel utca 20 — orthopedic, ophthalmic & dental specialty clinic',
    },
    clinicId: 'lehel-20',
    serviceIds: ['orthopedics', 'ophthalmology', 'dentistry'],
  },

  // ── Facilities ────────────────────────────────────────────────────
  {
    id: 'facility-nogradi-17-primary',
    category: 'facilities',
    src: siteImages.clinics['nogradi-17'],
    alt: {
      hu: 'Ambuláns alapellátási központ — Nógrádi Mátyás utca 17.',
      en: 'Ambulatory primary-care center — Nógrádi Mátyás utca 17',
    },
    caption: {
      hu: 'Ambuláns alapellátási központ és CT épület',
      en: 'Ambulatory primary-care center & CT building',
    },
    clinicId: 'nogradi-17',
    facilityId: 'nogradi-17-primary',
    serviceIds: ['primary-acute-care', 'imaging-diagnostics'],
  },
  {
    id: 'facility-nogradi-22-surgery',
    category: 'facilities',
    src: siteImages.clinics['nogradi-22'],
    alt: {
      hu: 'Sebészeti és képalkotó részleg — Nógrádi Mátyás utca 22.',
      en: 'Surgery & imaging unit — Nógrádi Mátyás utca 22',
    },
    caption: {
      hu: 'Lágysebészeti műtő, ultrahang és onkológiai kezelő',
      en: 'Soft-tissue surgery suite, ultrasound & oncology unit',
    },
    clinicId: 'nogradi-22',
    facilityId: 'nogradi-22-surgery',
    serviceIds: ['soft-tissue-surgery', 'imaging-diagnostics', 'oncology'],
  },
  {
    id: 'facility-lehel-20-specialty',
    category: 'facilities',
    src: siteImages.clinics['lehel-20'],
    alt: {
      hu: 'Szakrendelő — Lehel utca 20., Debrecen',
      en: 'Specialty clinic — Lehel utca 20, Debrecen',
    },
    caption: {
      hu: 'Ortopédiai, szemészeti és fogászati rendelők',
      en: 'Orthopedic, ophthalmic & dental rooms',
    },
    clinicId: 'lehel-20',
    facilityId: 'lehel-20-specialty',
    serviceIds: ['orthopedics', 'ophthalmology', 'dentistry'],
  },

  // ── Equipment ─────────────────────────────────────────────────────
  {
    id: 'equipment-ct',
    category: 'equipment',
    src: siteImages.ct,
    alt: {
      hu: 'GE Brightspeed CT-készülék — Net Vet Kft., Debrecen',
      en: 'GE Brightspeed CT scanner — Net Vet Kft., Debrecen',
    },
    caption: {
      hu: 'Saját CT-készülék a Nógrádi Mátyás utcai épületekben',
      en: 'On-site CT scanner at the Nógrádi Mátyás street buildings',
    },
    clinicId: 'nogradi-17',
    equipmentId: 'ct',
    serviceIds: ['imaging-diagnostics'],
  },

  // ── Team ──────────────────────────────────────────────────────────
  {
    id: 'team-dr-nagy-zsolt',
    category: 'team',
    src: siteImages.team['dr-nagy-zsolt'],
    alt: { hu: 'Dr. Nagy Zsolt', en: 'Dr. Nagy Zsolt' },
    caption: {
      hu: 'Dr. Nagy Zsolt — ügyvezető, lágysebészet',
      en: 'Dr. Nagy Zsolt — Managing Director, soft-tissue surgery',
    },
    clinicId: 'nogradi-17',
    doctorId: 'dr-nagy-zsolt',
  },
  {
    id: 'team-dr-toldi-eva',
    category: 'team',
    src: siteImages.team['dr-toldi-eva'],
    alt: { hu: 'Dr. Toldi Éva', en: 'Dr. Toldi Éva' },
    caption: {
      hu: 'Dr. Toldi Éva — belsőmedicina, kardiológia, ultrahang',
      en: 'Dr. Toldi Éva — internal medicine, cardiology, ultrasound',
    },
    clinicId: 'nogradi-17',
    doctorId: 'dr-toldi-eva',
  },
  {
    id: 'team-dr-nagy-otilia',
    category: 'team',
    src: siteImages.team['dr-nagy-otilia'],
    alt: { hu: 'Dr. Nagy Otília', en: 'Dr. Nagy Otília' },
    caption: {
      hu: 'Dr. Nagy Otília — szemészet',
      en: 'Dr. Nagy Otília — ophthalmology',
    },
    clinicId: 'lehel-20',
    doctorId: 'dr-nagy-otilia',
  },
  {
    id: 'team-dr-torok-viktor',
    category: 'team',
    src: siteImages.team['dr-torok-viktor'],
    alt: { hu: 'Dr. Török Viktor', en: 'Dr. Török Viktor' },
    caption: {
      hu: 'Dr. Török Viktor — ortopédia',
      en: 'Dr. Török Viktor — orthopedics',
    },
    clinicId: 'lehel-20',
    doctorId: 'dr-torok-viktor',
  },
  {
    id: 'team-dr-krizsan-janos',
    category: 'team',
    src: siteImages.team['dr-krizsan-janos'],
    alt: { hu: 'Dr. Krizsán János', en: 'Dr. Krizsán János' },
    caption: {
      hu: 'Dr. Krizsán János — lágysebészet, onkológia',
      en: 'Dr. Krizsán János — soft-tissue surgery, oncology',
    },
    clinicId: 'nogradi-22',
    doctorId: 'dr-krizsan-janos',
  },
  {
    id: 'team-dr-makszin-vivien',
    category: 'team',
    src: siteImages.team['dr-makszin-vivien'],
    alt: { hu: 'Dr. Makszin Vivien', en: 'Dr. Makszin Vivien' },
    caption: {
      hu: 'Dr. Makszin Vivien — fogászat',
      en: 'Dr. Makszin Vivien — dentistry',
    },
    clinicId: 'lehel-20',
    doctorId: 'dr-makszin-vivien',
  },

  // ── Historical archive ────────────────────────────────────────────
  {
    id: 'historical-founder',
    category: 'historical',
    src: siteImages.founder,
    alt: {
      hu: 'Dr. Nagy Elek — a Net Vet Kft. alapítója',
      en: 'Dr. Nagy Elek — founder of Net Vet Kft.',
    },
    caption: {
      hu: 'Dr. Nagy Elek — 45 éves családi örökség alapítója',
      en: 'Dr. Nagy Elek — founder of a 45-year family legacy',
    },
  },
  {
    id: 'historical-heritage-texture',
    category: 'historical',
    src: siteImages.heroTexture,
    alt: {
      hu: 'Net Vet Kft. — történeti archívum',
      en: 'Net Vet Kft. — historical archive',
    },
    caption: {
      hu: 'A Net Vet Kft. történetéből — netvet.hu archívum',
      en: 'From Net Vet Kft. history — netvet.hu archive',
    },
  },
]

export const galleryCategories: GalleryItem['category'][] = [
  'clinics',
  'facilities',
  'equipment',
  'team',
  'historical',
]
