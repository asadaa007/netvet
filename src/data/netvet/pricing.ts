import type { Bilingual, PriceColumn, PriceTable, PricingMeta } from './types'

const DOG: Bilingual = { hu: 'Kutya', en: 'Dog' }
const CAT: Bilingual = { hu: 'Macska', en: 'Cat' }
const EXOTIC: Bilingual = { hu: 'Egzotikus', en: 'Exotic' }
const FERRET: Bilingual = { hu: 'Görény', en: 'Ferret' }
const RABBIT: Bilingual = { hu: 'Nyúl', en: 'Rabbit' }

function species3(dog: number | null, cat: number | null, exotic: number | null): PriceColumn[] {
  return [
    { key: 'dog', label: DOG, amountHuf: dog },
    { key: 'cat', label: CAT, amountHuf: cat },
    { key: 'exotic', label: EXOTIC, amountHuf: exotic },
  ]
}

function vax4(dog: number | null, cat: number | null, ferret: number | null, rabbit: number | null): PriceColumn[] {
  return [
    { key: 'dog', label: DOG, amountHuf: dog },
    { key: 'cat', label: CAT, amountHuf: cat },
    { key: 'ferret', label: FERRET, amountHuf: ferret },
    { key: 'rabbit', label: RABBIT, amountHuf: rabbit },
  ]
}

function test2(dog: number | null, cat: number | null): PriceColumn[] {
  return [
    { key: 'dog', label: DOG, amountHuf: dog },
    { key: 'cat', label: CAT, amountHuf: cat },
  ]
}

/** Published list metadata — sourced from netvet.hu/árlista (2026.01.01). */
export const pricingMeta: PricingMeta = {
  effectiveFrom: '2026-01-01',
  effectiveFromLabel: {
    hu: 'Az árlista 2026.01.01-től visszavonásig érvényes.',
    en: 'This price list is valid from 1 January 2026 until withdrawn.',
  },
  currency: 'HUF',
  includesVat: {
    hu: 'A honlapunkon szereplő árak Forintban értendők és tartalmazzák az Áfa-t.',
    en: 'Prices on our website are in Hungarian Forints and include VAT.',
  },
  indicativeNote: {
    hu: 'Az árak tájékoztató jellegűek, függnek a testsúlytól, az esetleges komplikációtól.',
    en: 'Prices are indicative and depend on body weight and any complications.',
  },
  inquiryEmail: 'netvetkft@gmail.com',
  inquiryNote: {
    hu: 'Egyéb, a listában nem szereplő beavatkozásokról a netvetkft@gmail.com email címen érdeklődhetnek.',
    en: 'For procedures not listed here, enquire at netvetkft@gmail.com.',
  },
  surgeryExclusionNote: {
    hu: 'A műtétek árában nem szerepelnek az egyéb, kiegészítő vizsgálatok díjai (pl: szövettan, ultrahang, röntgen, vérvétel/laborvizsgálat, terápiás utókezelés (amely alapesetben nem része az ellátásnak)).',
    en: 'Surgery prices do not include additional tests (e.g. histology, ultrasound, X-ray, blood work, or therapeutic follow-up care where not part of standard treatment).',
  },
  diagnosticExclusionNote: {
    hu: 'Az endoszkóp árában nem szerepelnek az egyéb, kiegészítő vizsgálatok díjai (pl: szövettan, citológia, lavage, ultrahang, röntgen, vérvétel/laborvizsgálat, terápiás utókezelés (amely alapesetben nem része az ellátásnak)).',
    en: 'Endoscopy prices do not include additional tests (e.g. histology, cytology, lavage, ultrasound, X-ray, blood work, or therapeutic follow-up).',
  },
  testBloodDrawNote: {
    hu: 'A tesztek árai nem tartalmazzák a vérvétel díját.',
    en: 'Test prices do not include the blood draw fee.',
  },
  paymentMethodsPublished: false,
  paymentMethodsNote: {
    hu: 'A közzétett árlistán konkrét fizetési módok (készpénz, bankkártya stb.) nem szerepelnek. A fizetés részleteit a rendelőben, időpont egyeztetéskor tudjuk megerősíteni.',
    en: 'The published price list does not specify payment methods (cash, card, etc.). Payment details can be confirmed at the clinic when booking your appointment.',
  },
}

export const priceTables: PriceTable[] = [
  // ── Consultation ──────────────────────────────────────────────────
  {
    id: 'consultation-general',
    section: 'consultation',
    title: { hu: 'Általános díjak', en: 'General fees' },
    rows: [
      {
        id: 'exam-fee',
        name: { hu: 'Vizsgálati díj', en: 'Examination fee' },
        columns: species3(19000, 19000, 12000),
        serviceId: 'primary-acute-care',
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'assistant-fee',
        name: {
          hu: 'Asszisztensi díj (időpont nélkül érkező, komplikált, több vizsgálatot igénylő betegallátás esetén)',
          en: 'Assistant fee (walk-in, complex cases requiring multiple examinations)',
        },
        columns: species3(7500, 7500, 7500),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'single-system-exam',
        name: {
          hu: 'Egy szervrendszerre korlátozódó fizikális vizsgálat',
          en: 'Physical examination limited to one organ system',
        },
        columns: species3(12000, 12000, 12000),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'follow-up-fee',
        name: { hu: 'Utókezelési díj', en: 'Follow-up treatment fee' },
        columns: species3(12000, 12000, 7000),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'weekend-surcharge',
        name: {
          hu: 'Hétvégi pótdíj (szombat 9.00–12.00 között)',
          en: 'Weekend surcharge (Saturday 9:00–12:00)',
        },
        columns: species3(15000, 15000, 15000),
        clinicIds: ['nogradi-17'],
      },
    ],
  },
  {
    id: 'consultation-other',
    section: 'consultation',
    title: { hu: 'Egyéb alapellátási díjak', en: 'Other primary-care fees' },
    rows: [
      {
        id: 'passport',
        name: { hu: 'Útlevél', en: 'Pet passport' },
        columns: species3(15000, 15000, 15000),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'microchip',
        name: { hu: 'Mikrochip', en: 'Microchip' },
        columns: species3(11000, 11000, 11000),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'prescription',
        name: { hu: 'Receptírás', en: 'Prescription fee' },
        columns: species3(4000, 4000, 4000),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'nail-trim',
        name: { hu: 'Karomvágás', en: 'Nail trim' },
        columns: species3(5000, 5000, 5000),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'anal-glands',
        name: {
          hu: 'Bűzmirigy manuális ürítése, tisztítása',
          en: 'Manual anal gland expression and cleaning',
        },
        columns: species3(5000, 5000, 5000),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'injection',
        name: { hu: 'Injekció beadás', en: 'Injection administration' },
        columns: species3(7000, 7000, 7000),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'hospitalization-daily',
        name: {
          hu: 'Kórházi elhelyezés napi díja (nem tartalmazza a gyógyszerfelhasználást)',
          en: 'Daily hospitalization fee (medication not included)',
        },
        columns: species3(20000, 20000, 20000),
        clinicIds: ['nogradi-17', 'nogradi-22'],
      },
    ],
  },

  // ── Emergency ─────────────────────────────────────────────────────
  {
    id: 'emergency-on-call',
    section: 'emergency',
    title: { hu: 'Ügyeleti díjak', en: 'On-call fees' },
    rows: [
      {
        id: 'on-call-surcharge',
        name: {
          hu: 'Ügyeleti pótdíj és rendelkezésre állási díj (ez az összeg nem tartalmazza az ellátással kapcsolatos vizsgálati díjat, gyógyszer, kötszer felhasználást és az esetleg szükségessé váló kiegészítő vizsgálatok pl: labor, röntgen, ultrahang költségeit).',
          en: 'On-call surcharge and availability fee (does not include examination, medication, supplies, or additional tests such as lab, X-ray, or ultrasound).',
        },
        columns: species3(45000, 45000, 45000),
        clinicIds: ['nogradi-17', 'nogradi-22', 'lehel-20'],
      },
    ],
  },

  // ── Diagnostic ────────────────────────────────────────────────────
  {
    id: 'diagnostic-xray',
    section: 'diagnostic',
    title: { hu: 'Röntgen', en: 'X-ray (radiography)' },
    serviceId: 'imaging-diagnostics',
    equipmentId: 'xray',
    clinicIds: ['nogradi-17', 'nogradi-22', 'lehel-20'],
    rows: [
      {
        id: 'xray-1',
        name: {
          hu: 'Röntgenfelvétel készítése és elbírálása I.',
          en: 'X-ray capture and evaluation I',
        },
        columns: species3(18000, 18000, 18000),
        serviceId: 'imaging-diagnostics',
        clinicIds: ['nogradi-17', 'nogradi-22', 'lehel-20'],
      },
      {
        id: 'xray-2',
        name: {
          hu: 'Röntgenfelvétel készítése és elbírálása II.',
          en: 'X-ray capture and evaluation II',
        },
        columns: species3(10000, 10000, 10000),
        serviceId: 'imaging-diagnostics',
        clinicIds: ['nogradi-17', 'nogradi-22', 'lehel-20'],
      },
      {
        id: 'xray-chest-3view',
        name: {
          hu: 'Háromirányú mellkasröntgen áttétkeresés céljából altatásban',
          en: 'Three-view chest X-ray under anaesthesia for metastasis screening',
        },
        columns: [
          { key: 'dog_1_20', label: { hu: 'Kutya 1–20 kg', en: 'Dog 1–20 kg' }, amountHuf: 50000 },
          { key: 'dog_21_40', label: { hu: 'Kutya 21–40 kg', en: 'Dog 21–40 kg' }, amountHuf: 55000 },
          { key: 'dog_40_plus', label: { hu: 'Kutya 40 kg fölött', en: 'Dog over 40 kg' }, amountHuf: 65000 },
          { key: 'cat', label: CAT, amountHuf: 50000 },
        ],
        serviceId: 'imaging-diagnostics',
        clinicIds: ['nogradi-17', 'nogradi-22'],
      },
    ],
  },
  {
    id: 'diagnostic-ct',
    section: 'diagnostic',
    title: { hu: 'CT', en: 'CT' },
    serviceId: 'imaging-diagnostics',
    equipmentId: 'ct',
    clinicIds: ['nogradi-17', 'nogradi-22'],
    rows: [
      {
        id: 'ct-primary',
        name: { hu: 'CT vizsgálat szakvéleménnyel', en: 'CT scan with specialist report' },
        columns: species3(115000, 115000, 115000),
        serviceId: 'imaging-diagnostics',
        clinicIds: ['nogradi-17', 'nogradi-22'],
      },
      {
        id: 'ct-additional-region',
        name: { hu: 'CT vizsgálat – további régió', en: 'CT scan – additional region' },
        columns: species3(22000, 22000, 22000),
        serviceId: 'imaging-diagnostics',
        clinicIds: ['nogradi-17', 'nogradi-22'],
      },
    ],
  },
  {
    id: 'diagnostic-ultrasound',
    section: 'diagnostic',
    title: { hu: 'Ultrahang vizsgálat', en: 'Ultrasound examination' },
    serviceId: 'imaging-diagnostics',
    equipmentId: 'ultrasound',
    clinicIds: ['nogradi-22'],
    rows: [
      {
        id: 'us-abdominal',
        name: { hu: 'Hasűri', en: 'Abdominal' },
        columns: species3(25000, 25000, 25000),
        serviceId: 'imaging-diagnostics',
        clinicIds: ['nogradi-22'],
      },
      {
        id: 'us-cardiology',
        name: { hu: 'Kardiológiai', en: 'Cardiology' },
        columns: species3(30000, 30000, null),
        serviceId: 'imaging-diagnostics',
        clinicIds: ['nogradi-22'],
      },
      {
        id: 'us-abdominal-cardiology',
        name: { hu: 'Hasűri és kardiológiai', en: 'Abdominal and cardiology' },
        columns: species3(45000, 45000, null),
        serviceId: 'imaging-diagnostics',
        clinicIds: ['nogradi-22'],
      },
      {
        id: 'us-targeted',
        name: { hu: 'Célzott szervi', en: 'Targeted organ' },
        columns: species3(15000, 15000, null),
        serviceId: 'imaging-diagnostics',
        clinicIds: ['nogradi-22'],
      },
      {
        id: 'us-reproductive',
        name: { hu: 'Szaporodásbiológiai', en: 'Reproductive' },
        columns: species3(15000, 15000, null),
        serviceId: 'imaging-diagnostics',
        clinicIds: ['nogradi-22'],
      },
      {
        id: 'us-reproductive-control',
        name: { hu: 'Szaporodásbiológiai kontroll', en: 'Reproductive follow-up' },
        columns: species3(8000, 8000, null),
        serviceId: 'imaging-diagnostics',
        clinicIds: ['nogradi-22'],
      },
      {
        id: 'us-control-1month',
        name: { hu: 'Kontroll, egy hónapon belül', en: 'Follow-up within one month' },
        columns: species3(15000, 15000, 15000),
        serviceId: 'imaging-diagnostics',
        clinicIds: ['nogradi-22'],
      },
    ],
  },
  {
    id: 'diagnostic-endoscopy',
    section: 'diagnostic',
    title: { hu: 'Endoszkópos vizsgálatok', en: 'Endoscopic examinations' },
    description: {
      hu: 'Endoszkópos vizsgálat lehet: légúti, gyomor-nyelőcső, hallójárat, orrüreg, húgyhólyag, húgycső, végbél, stb.',
      en: 'Endoscopy may include airway, gastro-oesophageal, ear canal, nasal cavity, bladder, urethra, rectum, etc.',
    },
    disclaimer: pricingMeta.diagnosticExclusionNote,
    rows: [
      {
        id: 'endoscopy-base',
        name: { hu: 'Vizsgálati díj', en: 'Examination fee' },
        amountHuf: 60000,
        note: {
          hu: '+ aneszteziológia',
          en: '+ anaesthesiology',
        },
        requiresConsultation: true,
        clinicIds: ['nogradi-22'],
      },
    ],
  },
  {
    id: 'diagnostic-tests',
    section: 'diagnostic',
    title: { hu: 'Tesztek', en: 'Rapid tests' },
    disclaimer: pricingMeta.testBloodDrawNote,
    rows: [
      {
        id: 'test-heartworm',
        name: { hu: 'Szívféreg teszt (IDEXX)', en: 'Heartworm test (IDEXX)' },
        columns: test2(13000, 13000),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'test-parvo',
        name: { hu: 'Parvovírus teszt (IDEXX)', en: 'Parvovirus test (IDEXX)' },
        columns: test2(12000, 12000),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'test-fiv-felv',
        name: { hu: 'Combo (Fiv-Felv) teszt (IDEXX)', en: 'Combo (FIV-FeLV) test (IDEXX)' },
        columns: test2(null, 18000),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'test-giardia',
        name: { hu: 'Giardia teszt (IDEXX)', en: 'Giardia test (IDEXX)' },
        columns: test2(12000, 12000),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'test-4dx',
        name: {
          hu: '4Dx Plus teszt – kullancs által terjesztett betegségek vizsgálata (IDEXX)',
          en: '4Dx Plus test – tick-borne disease panel (IDEXX)',
        },
        columns: test2(18000, 18000),
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'test-cpl',
        name: {
          hu: 'cPL teszt – Hasnyálmirigy funkció gyorsteszt (IDEXX)',
          en: 'cPL test – pancreatic function rapid test (IDEXX)',
        },
        columns: test2(20000, 20000),
        clinicIds: ['nogradi-17'],
      },
    ],
  },
  {
    id: 'diagnostic-lab',
    section: 'diagnostic',
    title: { hu: 'Vérvétel – laborvizsgálatok (rendelői)', en: 'Blood draw & in-clinic laboratory' },
    rows: [
      { id: 'lab-blood-draw', name: { hu: 'Vérvétel', en: 'Blood draw' }, amountHuf: 6000, clinicIds: ['nogradi-17'] },
      {
        id: 'lab-cbc',
        name: { hu: 'Hematológiai vérkép (IDEXX)', en: 'Haematology blood count (IDEXX)' },
        amountHuf: 9500,
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'lab-emergency',
        name: {
          hu: 'Sürgősségi vérlabor és hematológiai vérkép (IDEXX)',
          en: 'Emergency blood panel and haematology (IDEXX)',
        },
        amountHuf: 36000,
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'lab-progesterone',
        name: { hu: 'Vér progeszteron szint mérés', en: 'Blood progesterone level' },
        amountHuf: 12000,
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'lab-routine',
        name: { hu: 'Net Vet Rutin általános vérlabor', en: 'Net Vet routine general blood panel' },
        amountHuf: 26000,
        clinicIds: ['nogradi-17'],
      },
      {
        id: 'lab-t4-tsh',
        name: { hu: 'Net Vet T4 és TSH (pajzsmirigy funkció)', en: 'Net Vet T4 and TSH (thyroid function)' },
        amountHuf: 21000,
        clinicIds: ['nogradi-17'],
      },
      { id: 'lab-tsh', name: { hu: 'Net Vet TSH', en: 'Net Vet TSH' }, amountHuf: 10500, clinicIds: ['nogradi-17'] },
      { id: 'lab-t4', name: { hu: 'Net Vet T4 (tiroxin)', en: 'Net Vet T4 (thyroxine)' }, amountHuf: 10500, clinicIds: ['nogradi-17'] },
      { id: 'lab-cortisol', name: { hu: 'Net Vet Kortizol', en: 'Net Vet cortisol' }, amountHuf: 10500, clinicIds: ['nogradi-17'] },
      { id: 'lab-apti', name: { hu: 'APTI – véralvadás (IDEXX)', en: 'APTT – coagulation (IDEXX)' }, amountHuf: 10500, clinicIds: ['nogradi-17'] },
      { id: 'lab-pti', name: { hu: 'PTI – véralvadás (IDEXX)', en: 'PT – coagulation (IDEXX)' }, amountHuf: 10500, clinicIds: ['nogradi-17'] },
      {
        id: 'lab-blood-gas',
        name: { hu: 'Vérgáz analízis (IDEXX)', en: 'Blood gas analysis (IDEXX)' },
        amountHuf: 15000,
        clinicIds: ['nogradi-17'],
      },
    ],
  },
  {
    id: 'diagnostic-histology',
    section: 'diagnostic',
    title: { hu: 'Szövettani és egyéb vizsgálatok', en: 'Histology and other laboratory tests' },
    rows: [
      {
        id: 'hist-cytology',
        name: {
          hu: 'Citológiai mintavétel és vizsgálat (Praxislab) Pl: vékonytű aspiráció egy elváltozásból',
          en: 'Cytology sampling and examination (Praxislab), e.g. fine-needle aspiration',
        },
        amountHuf: 35500,
        clinicIds: ['nogradi-17', 'nogradi-22'],
      },
      {
        id: 'hist-bal',
        name: {
          hu: 'Bronchoalveolaris Lavage citológia, mikrobiológiai vizsgálata (Praxislab)',
          en: 'BAL cytology and microbiology (Praxislab)',
        },
        amountHuf: 48000,
        clinicIds: ['nogradi-22'],
      },
      {
        id: 'hist-mammary-simple',
        name: {
          hu: 'Komplett emlőléc szövettani vizsgálata egyszerű leírással (Mátrix szövettani labor)',
          en: 'Complete mammary chain histology with simple report (Mátrix lab)',
        },
        amountHuf: 38000,
        clinicIds: ['nogradi-22'],
      },
      {
        id: 'hist-mammary-detailed',
        name: {
          hu: 'Komplett emlőléc szövettani vizsgálata részletes leírással (Mátrix szövettani labor)',
          en: 'Complete mammary chain histology with detailed report (Mátrix lab)',
        },
        amountHuf: 45000,
        clinicIds: ['nogradi-22'],
      },
      {
        id: 'hist-simple',
        name: {
          hu: 'Szövettani vizsgálat egyszerű leírással (Mátrix szövettani labor)',
          en: 'Histology with simple report (Mátrix lab)',
        },
        amountHuf: 24000,
        clinicIds: ['nogradi-17', 'nogradi-22'],
      },
      {
        id: 'hist-detailed',
        name: {
          hu: 'Szövettani vizsgálat részletes leírással (Mátrix szövettani labor)',
          en: 'Histology with detailed report (Mátrix lab)',
        },
        amountHuf: 32000,
        clinicIds: ['nogradi-17', 'nogradi-22'],
      },
    ],
  },

  // ── Surgery ───────────────────────────────────────────────────────
  {
    id: 'surgery-neutering',
    section: 'surgery',
    title: { hu: 'Ivartalanítás', en: 'Spaying & neutering' },
    serviceId: 'neutering',
    clinicIds: ['nogradi-17', 'nogradi-22'],
    disclaimer: pricingMeta.surgeryExclusionNote,
    rows: [
      {
        id: 'neuter-female',
        name: { hu: 'Nőstény', en: 'Female' },
        columns: [
          { key: 'dog_1_10', label: { hu: 'Kutya 1–10 kg', en: 'Dog 1–10 kg' }, amountHuf: 72000 },
          { key: 'dog_11_20', label: { hu: 'Kutya 11–20 kg', en: 'Dog 11–20 kg' }, amountHuf: 77000 },
          { key: 'dog_21_30', label: { hu: 'Kutya 21–30 kg', en: 'Dog 21–30 kg' }, amountHuf: 82000 },
          { key: 'dog_31_40', label: { hu: 'Kutya 31–40 kg', en: 'Dog 31–40 kg' }, amountHuf: 90000 },
          { key: 'dog_40_plus', label: { hu: 'Kutya 40 kg fölött', en: 'Dog over 40 kg' }, amountHuf: 100000 },
          { key: 'cat', label: CAT, amountHuf: 40000 },
          { key: 'exotic', label: EXOTIC, amountHuf: 55000 },
        ],
        serviceId: 'neutering',
      },
      {
        id: 'neuter-male',
        name: { hu: 'Hím', en: 'Male' },
        columns: [
          { key: 'dog_1_10', label: { hu: 'Kutya 1–10 kg', en: 'Dog 1–10 kg' }, amountHuf: 50000 },
          { key: 'dog_11_20', label: { hu: 'Kutya 11–20 kg', en: 'Dog 11–20 kg' }, amountHuf: 55000 },
          { key: 'dog_21_30', label: { hu: 'Kutya 21–30 kg', en: 'Dog 21–30 kg' }, amountHuf: 60000 },
          { key: 'dog_31_40', label: { hu: 'Kutya 31–40 kg', en: 'Dog 31–40 kg' }, amountHuf: 65000 },
          { key: 'dog_40_plus', label: { hu: 'Kutya 40 kg fölött', en: 'Dog over 40 kg' }, amountHuf: 80000 },
          { key: 'cat', label: CAT, amountHuf: 27500 },
          { key: 'exotic', label: EXOTIC, amountHuf: 55000 },
        ],
        serviceId: 'neutering',
      },
      {
        id: 'neuter-pyometra',
        name: { hu: 'Pyometra (méhgyulladás)', en: 'Pyometra' },
        columns: [
          { key: 'dog_1_10', label: { hu: 'Kutya 1–10 kg', en: 'Dog 1–10 kg' }, amountHuf: 115000 },
          { key: 'dog_11_20', label: { hu: 'Kutya 11–20 kg', en: 'Dog 11–20 kg' }, amountHuf: 130000 },
          { key: 'dog_21_30', label: { hu: 'Kutya 21–30 kg', en: 'Dog 21–30 kg' }, amountHuf: 145000 },
          { key: 'dog_31_40', label: { hu: 'Kutya 31–40 kg', en: 'Dog 31–40 kg' }, amountHuf: 160000 },
          { key: 'dog_40_plus', label: { hu: 'Kutya 40 kg fölött', en: 'Dog over 40 kg' }, amountHuf: 175000 },
          { key: 'cat', label: CAT, amountHuf: 95000 },
          { key: 'exotic', label: EXOTIC, amountHuf: 95000 },
        ],
        serviceId: 'neutering',
        requiresConsultation: true,
      },
    ],
  },
  {
    id: 'surgery-caesarean',
    section: 'surgery',
    title: { hu: 'Császármetszés', en: 'Caesarean section' },
    serviceId: 'soft-tissue-surgery',
    disclaimer: pricingMeta.surgeryExclusionNote,
    rows: [
      {
        id: 'caesarean',
        name: { hu: 'Császármetszés', en: 'Caesarean section' },
        columns: [
          { key: 'dog_1_20', label: { hu: 'Kutya 1–20 kg', en: 'Dog 1–20 kg' }, amountHuf: 120000 },
          { key: 'dog_21_40', label: { hu: 'Kutya 21–40 kg', en: 'Dog 21–40 kg' }, amountHuf: 140000 },
          { key: 'dog_40_plus', label: { hu: 'Kutya 40 kg fölött', en: 'Dog over 40 kg' }, amountHuf: 170000 },
          { key: 'cat', label: CAT, amountHuf: 110000 },
        ],
        serviceId: 'soft-tissue-surgery',
        requiresConsultation: true,
      },
    ],
  },
  {
    id: 'surgery-oncology-chemo',
    section: 'surgery',
    title: { hu: 'Onkológiai kezelések', en: 'Oncology treatments' },
    serviceId: 'oncology',
    clinicIds: ['nogradi-22'],
    rows: [
      {
        id: 'chemo-short',
        name: { hu: 'Onkológiai kemoterápiás kezelés – rövid idejű', en: 'Oncology chemotherapy – short course' },
        columns: [
          { key: '1_10', label: { hu: '1–10 ttkg', en: '1–10 kg' }, amountHuf: 60000 },
          { key: '11_20', label: { hu: '11–20 ttkg', en: '11–20 kg' }, amountHuf: 65000 },
          { key: '21_30', label: { hu: '21–30 ttkg', en: '21–30 kg' }, amountHuf: 70000 },
          { key: '31_40', label: { hu: '31–40 ttkg', en: '31–40 kg' }, amountHuf: 75000 },
          { key: '41_plus', label: { hu: '41 ttkg-tól', en: 'From 41 kg' }, amountHuf: 80000 },
        ],
        serviceId: 'oncology',
        requiresConsultation: true,
      },
      {
        id: 'chemo-long',
        name: { hu: 'Onkológiai kemoterápiás kezelés – hosszú idejű', en: 'Oncology chemotherapy – long course' },
        columns: [
          { key: '1_10', label: { hu: '1–10 ttkg', en: '1–10 kg' }, amountHuf: 80000 },
          { key: '11_20', label: { hu: '11–20 ttkg', en: '11–20 kg' }, amountHuf: 85000 },
          { key: '21_30', label: { hu: '21–30 ttkg', en: '21–30 kg' }, amountHuf: 90000 },
          { key: '31_40', label: { hu: '31–40 ttkg', en: '31–40 kg' }, amountHuf: 95000 },
          { key: '41_plus', label: { hu: '41 ttkg-tól', en: 'From 41 kg' }, amountHuf: 100000 },
        ],
        serviceId: 'oncology',
        requiresConsultation: true,
      },
    ],
  },
  {
    id: 'surgery-vaginal-prolapse',
    section: 'surgery',
    title: {
      hu: 'Hüvelyelőesés műtéti megoldása + ivartalanítás',
      en: 'Vaginal prolapse repair + spay',
    },
    serviceId: 'soft-tissue-surgery',
    disclaimer: pricingMeta.surgeryExclusionNote,
    rows: [
      {
        id: 'vaginal-prolapse',
        name: {
          hu: 'Hüvelyelőesés műtéti megoldása + ivartalanítás',
          en: 'Vaginal prolapse repair + spay',
        },
        columns: [
          { key: 'dog_1_20', label: { hu: 'Kutya 1–20 kg', en: 'Dog 1–20 kg' }, amountHuf: 150000 },
          { key: 'dog_21_40', label: { hu: 'Kutya 21–40 kg', en: 'Dog 21–40 kg' }, amountHuf: 180000 },
          { key: 'dog_40_plus', label: { hu: 'Kutya 40 kg fölött', en: 'Dog over 40 kg' }, amountHuf: 200000 },
          { key: 'cat', label: CAT, amountHuf: 80000 },
        ],
        serviceId: 'soft-tissue-surgery',
        requiresConsultation: true,
      },
    ],
  },
  {
    id: 'surgery-mammary',
    section: 'surgery',
    title: { hu: 'Emlőléc műtétek', en: 'Mammary chain surgery' },
    disclaimer: pricingMeta.surgeryExclusionNote,
    rows: [
      {
        id: 'mammary-removal',
        name: { hu: 'Emlőléc eltávolítás', en: 'Mammary chain removal' },
        columns: [
          { key: 'dog_1_10', label: { hu: 'Kutya 1–10 kg', en: 'Dog 1–10 kg' }, amountHuf: 150000 },
          { key: 'dog_11_20', label: { hu: 'Kutya 11–20 kg', en: 'Dog 11–20 kg' }, amountHuf: 160000 },
          { key: 'dog_21_30', label: { hu: 'Kutya 21–30 kg', en: 'Dog 21–30 kg' }, amountHuf: 170000 },
          { key: 'dog_31_40', label: { hu: 'Kutya 31–40 kg', en: 'Dog 31–40 kg' }, amountHuf: 180000 },
          { key: 'dog_40_plus', label: { hu: 'Kutya 40 kg fölött', en: 'Dog over 40 kg' }, amountHuf: 200000 },
          { key: 'cat', label: CAT, amountHuf: 120000 },
        ],
        serviceId: 'soft-tissue-surgery',
        requiresConsultation: true,
      },
      {
        id: 'mammary-removal-spay',
        name: {
          hu: 'Emlőléc eltávolítás és ivartalanítás',
          en: 'Mammary chain removal and spay',
        },
        columns: [
          { key: 'dog_1_10', label: { hu: 'Kutya 1–10 kg', en: 'Dog 1–10 kg' }, amountHuf: 200000 },
          { key: 'dog_11_20', label: { hu: 'Kutya 11–20 kg', en: 'Dog 11–20 kg' }, amountHuf: 220000 },
          { key: 'dog_21_30', label: { hu: 'Kutya 21–30 kg', en: 'Dog 21–30 kg' }, amountHuf: 240000 },
          { key: 'dog_31_40', label: { hu: 'Kutya 31–40 kg', en: 'Dog 31–40 kg' }, amountHuf: 260000 },
          { key: 'dog_40_plus', label: { hu: 'Kutya 40 kg fölött', en: 'Dog over 40 kg' }, amountHuf: 280000 },
          { key: 'cat', label: CAT, amountHuf: 140000 },
        ],
        serviceId: 'soft-tissue-surgery',
        requiresConsultation: true,
      },
    ],
  },
  {
    id: 'surgery-hernia',
    section: 'surgery',
    title: { hu: 'Sérvműtétek', en: 'Hernia surgery' },
    disclaimer: pricingMeta.surgeryExclusionNote,
    rows: [
      {
        id: 'hernia-inguinal',
        name: { hu: 'Lágyéksérv műtét (1 oldali)', en: 'Inguinal hernia repair (one side)' },
        columns: [
          { key: 'dog_1_10', label: { hu: 'Kutya 1–10 kg', en: 'Dog 1–10 kg' }, amountHuf: 70000 },
          { key: 'dog_11_20', label: { hu: 'Kutya 11–20 kg', en: 'Dog 11–20 kg' }, amountHuf: 80000 },
          { key: 'dog_21_30', label: { hu: 'Kutya 21–30 kg', en: 'Dog 21–30 kg' }, amountHuf: 90000 },
          { key: 'dog_31_40', label: { hu: 'Kutya 31–40 kg', en: 'Dog 31–40 kg' }, amountHuf: 100000 },
          { key: 'dog_40_plus', label: { hu: 'Kutya 40 kg fölött', en: 'Dog over 40 kg' }, amountHuf: 110000 },
          { key: 'cat', label: CAT, amountHuf: 50000 },
        ],
        serviceId: 'soft-tissue-surgery',
        requiresConsultation: true,
      },
      {
        id: 'hernia-umbilical',
        name: { hu: 'Köldöksérv műtét', en: 'Umbilical hernia repair' },
        columns: [
          { key: 'dog_1_10', label: { hu: 'Kutya 1–10 kg', en: 'Dog 1–10 kg' }, amountHuf: 50000 },
          { key: 'dog_11_20', label: { hu: 'Kutya 11–20 kg', en: 'Dog 11–20 kg' }, amountHuf: 55000 },
          { key: 'dog_21_30', label: { hu: 'Kutya 21–30 kg', en: 'Dog 21–30 kg' }, amountHuf: 60000 },
          { key: 'dog_31_40', label: { hu: 'Kutya 31–40 kg', en: 'Dog 31–40 kg' }, amountHuf: 65000 },
          { key: 'dog_40_plus', label: { hu: 'Kutya 40 kg fölött', en: 'Dog over 40 kg' }, amountHuf: 75000 },
          { key: 'cat', label: CAT, amountHuf: 50000 },
        ],
        serviceId: 'soft-tissue-surgery',
        requiresConsultation: true,
      },
      {
        id: 'hernia-perineal',
        name: {
          hu: 'Gátsérv (1 oldali sérvműtét+kasztráció+rögzítés)',
          en: 'Perineal hernia (repair + castration + fixation)',
        },
        columns: [
          { key: 'dog_1_10', label: { hu: 'Kutya 1–10 kg', en: 'Dog 1–10 kg' }, amountHuf: 150000 },
          { key: 'dog_11_20', label: { hu: 'Kutya 11–20 kg', en: 'Dog 11–20 kg' }, amountHuf: 170000 },
          { key: 'dog_21_30', label: { hu: 'Kutya 21–30 kg', en: 'Dog 21–30 kg' }, amountHuf: 190000 },
          { key: 'dog_31_40', label: { hu: 'Kutya 31–40 kg', en: 'Dog 31–40 kg' }, amountHuf: 210000 },
          { key: 'dog_40_plus', label: { hu: 'Kutya 40 kg fölött', en: 'Dog over 40 kg' }, amountHuf: 240000 },
          { key: 'cat', label: CAT, amountHuf: 105000 },
        ],
        serviceId: 'soft-tissue-surgery',
        requiresConsultation: true,
      },
    ],
  },
  {
    id: 'surgery-other-note',
    section: 'surgery',
    title: { hu: 'További műtétek', en: 'Additional surgery' },
    disclaimer: pricingMeta.surgeryExclusionNote,
    rows: [
      {
        id: 'surgery-exploratory',
        name: { hu: 'Diagnosztikai feltárás', en: 'Exploratory surgery' },
        columns: [
          { key: 'dog_1_10', label: { hu: 'Kutya 1–10 kg', en: 'Dog 1–10 kg' }, amountHuf: 90000 },
          { key: 'dog_11_20', label: { hu: 'Kutya 11–20 kg', en: 'Dog 11–20 kg' }, amountHuf: 100000 },
          { key: 'dog_21_30', label: { hu: 'Kutya 21–30 kg', en: 'Dog 21–30 kg' }, amountHuf: 110000 },
          { key: 'dog_31_40', label: { hu: 'Kutya 31–40 kg', en: 'Dog 31–40 kg' }, amountHuf: 120000 },
          { key: 'dog_40_plus', label: { hu: 'Kutya 40 kg fölött', en: 'Dog over 40 kg' }, amountHuf: 140000 },
          { key: 'cat', label: CAT, amountHuf: 80000 },
          { key: 'exotic', label: EXOTIC, amountHuf: 80000 },
        ],
        serviceId: 'soft-tissue-surgery',
        requiresConsultation: true,
      },
      {
        id: 'surgery-tumour-small',
        name: { hu: 'Tumor eltávolítása (kicsi)', en: 'Tumour removal (small)' },
        columns: [
          { key: 'dog_1_10', label: { hu: 'Kutya 1–10 kg', en: 'Dog 1–10 kg' }, amountHuf: 80000 },
          { key: 'dog_11_20', label: { hu: 'Kutya 11–20 kg', en: 'Dog 11–20 kg' }, amountHuf: 90000 },
          { key: 'dog_21_30', label: { hu: 'Kutya 21–30 kg', en: 'Dog 21–30 kg' }, amountHuf: 100000 },
          { key: 'dog_31_40', label: { hu: 'Kutya 31–40 kg', en: 'Dog 31–40 kg' }, amountHuf: 110000 },
          { key: 'dog_40_plus', label: { hu: 'Kutya 40 kg fölött', en: 'Dog over 40 kg' }, amountHuf: 130000 },
          { key: 'cat', label: CAT, amountHuf: 60000 },
        ],
        serviceId: 'soft-tissue-surgery',
        requiresConsultation: true,
      },
    ],
  },

  // ── Vaccination ───────────────────────────────────────────────────
  {
    id: 'vaccination-core',
    section: 'vaccination',
    title: { hu: 'Oltások', en: 'Vaccinations' },
    serviceId: 'vaccination',
    clinicIds: ['nogradi-17'],
    description: {
      hu: 'Egzotikus állatok: Tengerimalac, Vadászgörény, Nyúl.',
      en: 'Exotic animals: guinea pig, ferret, rabbit.',
    },
    rows: [
      {
        id: 'vax-rabies',
        name: {
          hu: 'Veszettség elleni oltás (Biocan R, Nobivac Rabies)',
          en: 'Rabies vaccination (Biocan R, Nobivac Rabies)',
        },
        columns: vax4(12000, 12000, 12000, null),
        serviceId: 'vaccination',
      },
      {
        id: 'vax-rabies-combo-dog',
        name: {
          hu: 'Veszettség-kombinált oltás (Nobivac DHPPI+LR, Versican L4R)',
          en: 'Rabies combination vaccine (Nobivac DHPPI+LR, Versican L4R)',
        },
        columns: vax4(20000, null, null, null),
        serviceId: 'vaccination',
      },
      {
        id: 'vax-combo-dog',
        name: {
          hu: 'Kombinált oltás (Vanguard Plus 7, Versican L4, Nobivac DHPPi+L)',
          en: 'Combination vaccine (Vanguard Plus 7, Versican L4, Nobivac DHPPi+L)',
        },
        columns: vax4(15000, null, 15000, null),
        serviceId: 'vaccination',
      },
      {
        id: 'vax-parvo',
        name: {
          hu: 'Parvovírus elleni oltás (Vanguard Plus CPV, Versican Plus P, Nobivac Puppy DP, Nobivac Parvo-C)',
          en: 'Parvovirus vaccination (Vanguard Plus CPV, Versican Plus P, Nobivac Puppy DP, Nobivac Parvo-C)',
        },
        columns: vax4(12500, null, null, null),
        serviceId: 'vaccination',
      },
      {
        id: 'vax-cat-combo',
        name: {
          hu: 'Macska kombinált oltás (Nobivac Tricat TRIO, Purevax RCP, Biofel PCH)',
          en: 'Cat combination vaccine (Nobivac Tricat TRIO, Purevax RCP, Biofel PCH)',
        },
        columns: vax4(null, 14500, null, null),
        serviceId: 'vaccination',
      },
      {
        id: 'vax-cat-combo-felv',
        name: {
          hu: 'Macska kombinált oltás (Purevax RCPCH+Felv, Leucofeligen)',
          en: 'Cat combination vaccine (Purevax RCPCH+Felv, Leucofeligen)',
        },
        columns: vax4(null, 18000, null, null),
        serviceId: 'vaccination',
      },
      {
        id: 'vax-cat-felv',
        name: { hu: 'Macskaleukózis elleni oltás (Versifel FELV)', en: 'Feline leukaemia vaccine (Versifel FELV)' },
        columns: vax4(null, 14000, null, null),
        serviceId: 'vaccination',
      },
      {
        id: 'vax-kennel-cough',
        name: { hu: 'Kennelköhögés elleni oltás (Nobivac KC)', en: 'Kennel cough vaccine (Nobivac KC)' },
        columns: vax4(15500, null, null, null),
        serviceId: 'vaccination',
      },
      {
        id: 'vax-rabbit-myxo',
        name: {
          hu: 'Nyulak vérzéses betegsége és myxomatosisa ellen (Pestorin mormyx)',
          en: 'Rabbit haemorrhagic disease & myxomatosis (Pestorin mormyx)',
        },
        columns: vax4(null, null, null, 7500),
        serviceId: 'vaccination',
      },
      {
        id: 'vax-rabbit-rhd',
        name: {
          hu: 'Nyulak vérzéses betegsége és myxomatosisa ellen (RHD1-RHD2) (Nobivac Myxo RHD Plus)',
          en: 'Rabbit RHD1-RHD2 (Nobivac Myxo RHD Plus)',
        },
        columns: vax4(null, null, null, 10500),
        serviceId: 'vaccination',
      },
      {
        id: 'vax-rabies-heartworm',
        name: {
          hu: 'Veszettség elleni oltás (Biocan R, Nobivac Rabies) + Szívféreg teszt',
          en: 'Rabies vaccination + heartworm test',
        },
        columns: vax4(19000, 19000, null, null),
        serviceId: 'vaccination',
      },
      {
        id: 'vax-combo-heartworm',
        name: {
          hu: 'Veszettség-kombinált oltás (Nobivac DHPPI+LR, Versican L4R) + Szívféreg teszt',
          en: 'Rabies combination vaccine + heartworm test',
        },
        columns: vax4(27000, 27000, null, null),
        serviceId: 'vaccination',
      },
    ],
  },
]
