import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Stethoscope,
  ScanLine,
  Bone,
  AlertTriangle,
  MapPin,
  Mail,
  CalendarHeart,
  Phone,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { ButtonLink, ButtonAnchor } from '@/components/ui/Button'
import { siteConfig } from '@/config/site'
import { useI18n } from '@/i18n/useI18n'

type CarePath = {
  id: string
  icon: LucideIcon
  label: string
  clinic: string
  clinicId: string
  address: string
  description: string
  email: string
  service?: string
  phone?: string
  phoneHref?: string
  emergency?: boolean
}

const paths: CarePath[] = [
  {
    id: 'primary',
    icon: Stethoscope,
    label: 'Routine & primary care',
    clinic: 'Nógrádi Mátyás utca 17',
    clinicId: 'nogradi-17',
    address: '4034 Debrecen — Primary care & CT',
    description:
      'Vaccinations, check-ups, acute cases, and basic ophthalmology or orthopedic assessments. Appointment recommended.',
    email: siteConfig.emails.appointments,
    service: 'alapellatas-akut',
  },
  {
    id: 'imaging',
    icon: ScanLine,
    label: 'Imaging & diagnosis',
    clinic: 'Nógrádi Mátyás utca 22',
    clinicId: 'nogradi-22',
    address: '4034 Debrecen — Surgery & imaging unit',
    description:
      'CT (GE Brightspeed 16), ultrasound (Samsung V8), and X-ray on site. Referrals and advanced diagnostics.',
    email: siteConfig.emails.appointments,
    service: 'kepalkoto-diagnosztika',
  },
  {
    id: 'specialty',
    icon: Bone,
    label: 'Orthopedics, eye & dental',
    clinic: 'Lehel utca 20',
    clinicId: 'lehel-20',
    address: '4032 Debrecen — Specialty clinic',
    description:
      'Specialist care with Dr. Török Viktor (orthopedics) and Dr. Nagy Otília (ophthalmology & dentistry). Appointment required.',
    email: siteConfig.emails.specialty,
    service: 'ortopedia',
    phone: '+36 52 501 694',
    phoneHref: siteConfig.petShopPhoneHref,
  },
  {
    id: 'emergency',
    icon: AlertTriangle,
    label: 'Emergency / urgent',
    clinic: 'On-call veterinary line',
    clinicId: 'nogradi-17',
    address: 'Available outside opening hours',
    description:
      'Do not wait for an online form outside opening hours. Call our veterinary on-call line immediately.',
    email: siteConfig.emails.general,
    emergency: true,
  },
]

export function CarePathRouter() {
  const { path, appointmentPath } = useI18n()
  const [selected, setSelected] = useState(paths[0])

  const buildAppointmentHref = (carePath: CarePath): string => {
    if (carePath.emergency) return siteConfig.emergencyPhoneHref
    return appointmentPath({
      clinic: carePath.clinicId,
      service: carePath.service,
    })
  }

  return (
    <Section id="care-path" tone="muted" className="scroll-mt-28">
      <SectionHeading
        eyebrow="Find the right care"
        title="Where should you go?"
        description="Tell us what you need — we will show you the right clinic, contact, and next step."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {paths.map((path) => {
            const Icon = path.icon
            const isActive = selected.id === path.id
            return (
              <button
                key={path.id}
                type="button"
                onClick={() => setSelected(path)}
                aria-pressed={isActive}
                className={`flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                  isActive
                    ? 'border-brand-300 bg-white shadow-card ring-2 ring-brand-100'
                    : 'border-ink-100 bg-white/60 hover:border-brand-200 hover:bg-white'
                }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    path.emergency
                      ? 'bg-accent-50 text-accent-600'
                      : 'bg-brand-50 text-brand-600'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-bold text-ink-950">{path.label}</span>
                  <span className="mt-0.5 block text-sm text-ink-500">{path.clinic}</span>
                </span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className={`rounded-3xl border p-7 shadow-card sm:p-8 ${
              selected.emergency
                ? 'border-accent-200 bg-accent-50/50'
                : 'border-ink-100 bg-white'
            }`}
          >
            <p className="flex items-center gap-2 text-sm font-semibold text-brand-700">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {selected.address}
            </p>
            <h3 className="mt-4 text-2xl font-bold text-ink-950">{selected.clinic}</h3>
            <p className="mt-3 leading-relaxed text-ink-600">{selected.description}</p>

            {!selected.emergency && (
              <p className="mt-4 flex items-center gap-2 text-sm text-ink-600">
                <Mail className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                {selected.email}
              </p>
            )}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {selected.emergency ? (
                <ButtonAnchor
                  href={siteConfig.emergencyPhoneHref}
                  size="lg"
                  className="bg-accent-600 hover:bg-accent-700"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Call on-call: {siteConfig.emergencyPhone}
                </ButtonAnchor>
              ) : (
                <>
                  <ButtonLink to={buildAppointmentHref(selected)} size="lg">
                    <CalendarHeart className="h-5 w-5" aria-hidden="true" />
                    Request appointment
                  </ButtonLink>
                  {selected.phoneHref && selected.phone && (
                    <ButtonAnchor href={selected.phoneHref} variant="outline" size="lg">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                      {selected.phone}
                    </ButtonAnchor>
                  )}
                  <Link
                    to={path('contact')}
                    className="inline-flex items-center justify-center text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    View all contact details →
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  )
}
