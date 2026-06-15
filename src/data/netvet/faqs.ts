import type { Faq } from './types'

/**
 * FAQ authored from the clinics' real operational statements (appointment
 * policy, out-of-hours line, location roles, pre-visit communication). These
 * are grounded in published site content, not invented marketing claims.
 */
export const faqs: Faq[] = [
  {
    id: 'appointment-needed',
    category: 'appointments',
    question: {
      hu: 'Szükséges-e időpontot foglalni?',
      en: 'Do I need to book an appointment?',
    },
    answer: {
      hu: 'Az alapellátáshoz időpont kérése ajánlott, a Lehel utcai szakrendeléshez (ortopédia, szemészet, fogászat) pedig időpont szükséges. A telefonos megkeresésekre korlátozottan tudunk válaszolni, ezért az e-mailes vagy űrlapos egyeztetést javasoljuk.',
      en: 'An appointment is recommended for primary care and required for the Lehel street specialty clinic (orthopedics, ophthalmology, dentistry). Phone availability is limited, so we recommend booking by email or via the form.',
    },
  },
  {
    id: 'out-of-hours',
    category: 'emergency',
    question: {
      hu: 'Mit tegyek rendelési időn kívül?',
      en: 'What should I do outside of opening hours?',
    },
    answer: {
      hu: 'Rendelési időn kívül kérjük, hívja az állatorvosi ügyeletet a +36 30 565 9255 telefonszámon.',
      en: 'Outside of opening hours, please call the veterinary on-call line at +36 30 565 9255.',
    },
  },
  {
    id: 'which-clinic',
    category: 'locations',
    question: {
      hu: 'Melyik rendelőbe menjek?',
      en: 'Which clinic should I visit?',
    },
    answer: {
      hu: 'A Nógrádi Mátyás utca 17. az alapellátás és CT helyszíne; a 22. szám alatt található a lágysebészet, ultrahang és onkológia; a Lehel utca 20. pedig az ortopédiai, szemészeti és fogászati szakrendelés helye.',
      en: 'Nógrádi Mátyás utca 17 handles primary care and CT; no. 22 houses soft-tissue surgery, ultrasound, and oncology; Lehel utca 20 is the orthopedics, ophthalmology, and dentistry specialty clinic.',
    },
  },
  {
    id: 'pre-visit-info',
    category: 'appointments',
    question: {
      hu: 'Mit küldjek el a szakrendelési időpont előtt?',
      en: 'What should I send before a specialty appointment?',
    },
    answer: {
      hu: 'Az e-mailes kommunikáció lehetővé teszi, hogy megossza velünk állata kórelőzményi adatait, korábbi vizsgálati eredményeit, fényképeket vagy képalkotó felvételeket. Ezeket a netvetlehel@gmail.com címre küldheti, amivel segíti a megfelelő időpont kiválasztását.',
      en: 'Email lets you share your pet’s medical history, previous results, photos, or imaging. Send them to netvetlehel@gmail.com to help us schedule the right appointment.',
    },
  },
  {
    id: 'which-animals',
    category: 'services',
    question: {
      hu: 'Milyen állatokat látnak el?',
      en: 'Which animals do you treat?',
    },
    answer: {
      hu: 'Elsősorban kutyák és macskák ellátásával foglalkozunk, de egyéb fajokkal is forduljon hozzánk bizalommal.',
      en: 'We primarily care for dogs and cats, but you are welcome to contact us about other species as well.',
    },
  },
  {
    id: 'grooming-petshop',
    category: 'services',
    question: {
      hu: 'Van állatkozmetika és petshop?',
      en: 'Do you offer grooming and a pet shop?',
    },
    answer: {
      hu: 'Igen. Állatkozmetikai szolgáltatást nyújtunk, a Lehel utcai részlegen pedig petshop is működik.',
      en: 'Yes. We offer grooming services, and there is a pet shop at the Lehel street unit.',
    },
  },
  {
    id: 'pricing-vat',
    category: 'pricing',
    question: {
      hu: 'Az árak tartalmazzák az Áfa-t?',
      en: 'Do prices include VAT?',
    },
    answer: {
      hu: 'A honlapunkon szereplő árak Forintban értendők és tartalmazzák az Áfa-t.',
      en: 'Prices on our website are in Hungarian Forints and include VAT.',
    },
  },
  {
    id: 'pricing-indicative',
    category: 'pricing',
    question: {
      hu: 'Véglegesek a feltüntetett árak?',
      en: 'Are listed prices final?',
    },
    answer: {
      hu: 'Az árak tájékoztató jellegűek, függnek a testsúlytól, az esetleges komplikációtól.',
      en: 'Prices are indicative and depend on body weight and any complications.',
    },
  },
  {
    id: 'pricing-not-listed',
    category: 'pricing',
    question: {
      hu: 'Mi van, ha a beavatkozás nincs az árlistán?',
      en: 'What if a procedure is not on the price list?',
    },
    answer: {
      hu: 'Egyéb, a listában nem szereplő beavatkozásokról a netvetkft@gmail.com email címen érdeklődhetnek.',
      en: 'For procedures not listed here, enquire at netvetkft@gmail.com.',
    },
  },
  {
    id: 'pricing-surgery-extras',
    category: 'pricing',
    question: {
      hu: 'A műtéti árak mit nem tartalmaznak?',
      en: 'What is not included in surgery prices?',
    },
    answer: {
      hu: 'A műtétek árában nem szerepelnek az egyéb, kiegészítő vizsgálatok díjai (pl: szövettan, ultrahang, röntgen, vérvétel/laborvizsgálat, terápiás utókezelés (amely alapesetben nem része az ellátásnak)).',
      en: 'Surgery prices do not include additional tests (e.g. histology, ultrasound, X-ray, blood work, or therapeutic follow-up care where not part of standard treatment).',
    },
  },
  {
    id: 'pricing-payment-methods',
    category: 'pricing',
    question: {
      hu: 'Milyen fizetési módok érhetők el?',
      en: 'What payment methods are available?',
    },
    answer: {
      hu: 'A közzétett árlistán konkrét fizetési módok (készpénz, bankkártya stb.) nem szerepelnek. A fizetés részleteit a rendelőben, időpont egyeztetéskor tudjuk megerősíteni.',
      en: 'The published price list does not specify payment methods (cash, card, etc.). Payment details can be confirmed at the clinic when booking your appointment.',
    },
  },
]
