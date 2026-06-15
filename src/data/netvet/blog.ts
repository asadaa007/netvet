import type { BlogArticle } from './types'

/**
 * Blog / news articles ("Hírek", "Aktualitások, akciók") sourced from the live
 * sites. Publish dates for the seasonal campaigns are approximate (the sites
 * show relative ordering rather than exact dates); the on-call notice date is
 * as published. Update dates when migrating from the CMS.
 */
export const blog: BlogArticle[] = [
  {
    id: 'free-heartworm-screening',
    slug: 'ingyenes-szivfereg-szures',
    title: {
      hu: 'Ingyenes szívféreg szűrés rendelőnkben',
      en: 'Free heartworm screening at our clinic',
    },
    excerpt: {
      hu: 'A szívférgesség elleni küzdelem napja alkalmából ingyenes szívféreg szűrést tartunk.',
      en: 'To mark Heartworm Awareness Day, we are holding a free heartworm screening.',
    },
    body: {
      hu: 'A szívférgesség elleni küzdelem napja alkalmából 2026. május 8-án 9:00–15:00 között INGYENES szívféreg szűrést végzünk rendelőnkben. Várjuk kedvencét a szűrésre!',
      en: 'To mark Heartworm Awareness Day, we are offering FREE heartworm screening at our clinic on 8 May 2026, from 9:00 to 15:00. Bring your pet in for a check!',
    },
    category: 'campaign',
    publishedAt: '2026-05-01',
    source: 'netvet.hu',
    tags: ['heartworm', 'prevention', 'campaign'],
    serviceIds: ['vaccination'],
    clinicIds: ['nogradi-17'],
  },
  {
    id: 'may-heartworm-awareness',
    slug: 'majusi-szivferegesseg-tema',
    title: {
      hu: 'Májusban központi témánk a szívférgesség',
      en: 'May’s focus: heartworm disease',
    },
    excerpt: {
      hu: 'Májusban 15% kedvezményt biztosítunk a szívféregtesztek és egyes megelőző termékek árából.',
      en: 'In May we offer 15% off heartworm tests and selected prevention products.',
    },
    body: {
      hu: 'Májusban központi témánk a szívférgesség. 15% kedvezményt biztosítunk a szívféregtesztek, és egyes megelőzéssel kapcsolatos termékek árából, valamint ingyenes szívféreg szűrési napot is szervezünk.',
      en: 'Our focus in May is heartworm disease. We offer 15% off heartworm tests and selected prevention products, and we are also organizing a free heartworm screening day.',
    },
    category: 'campaign',
    publishedAt: '2026-05-01',
    source: 'netvet.hu',
    tags: ['heartworm', 'prevention', 'offer'],
    serviceIds: ['vaccination'],
    clinicIds: ['nogradi-17'],
  },
  {
    id: 'on-call-system-change',
    slug: 'valtozas-az-ugyeleti-rendszerben',
    title: {
      hu: 'Változás az ügyeleti rendszerben!',
      en: 'Change to our on-call system',
    },
    excerpt: {
      hu: 'Tájékoztatás az állatorvosi ügyeleti rendszer változásáról.',
      en: 'Information about a change to the veterinary on-call system.',
    },
    body: {
      hu: 'Tájékoztatjuk kedves ügyfeleinket, hogy az állatorvosi ügyeleti rendszerben változás történt. Rendelési időn kívül kérjük, hívja az ügyeletet a +36 30 565 9255 telefonszámon.',
      en: 'Please note that there has been a change to the veterinary on-call system. Outside of opening hours, please call the on-call line at +36 30 565 9255.',
    },
    category: 'announcement',
    publishedAt: '2024-06-15',
    source: 'netvetlehel.hu',
    tags: ['on-call', 'announcement'],
    clinicIds: ['nogradi-17', 'nogradi-22', 'lehel-20'],
  },
]
