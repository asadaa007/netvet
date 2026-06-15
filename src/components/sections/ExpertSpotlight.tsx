import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CalendarHeart, Phone } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import {
  getFeaturedDoctors,
  getDoctorFocusAreas,
  getDoctorPrimaryContact,
  getDoctorRole,
  t,
} from '@/data/netvet'
import { viewportOnce } from '@/lib/motion'

import { useI18n } from '@/i18n/useI18n'

export function ExpertSpotlight() {
  const { path, appointmentPath } = useI18n()
  const featuredDoctors = getFeaturedDoctors()
  const [activeIndex, setActiveIndex] = useState(0)
  const doctor = featuredDoctors[activeIndex]

  if (!doctor) return null

  const role = getDoctorRole(doctor)
  const focusAreas = getDoctorFocusAreas(doctor)
  const contact = getDoctorPrimaryContact(doctor)

  return (
    <Section tone="default">
      <SectionHeading
        eyebrow="Expert people"
        title="The specialists behind your pet’s care"
        description="Named veterinarians with direct lines, consulting hours, and decades of combined experience."
      />

      <div className="mt-10 flex flex-wrap gap-2">
        {featuredDoctors.map((person, index) => (
          <button
            key={person.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-pressed={index === activeIndex}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              index === activeIndex
                ? 'bg-brand-600 text-white'
                : 'bg-ink-100 text-ink-700 hover:bg-brand-50 hover:text-brand-700'
            }`}
          >
            {person.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={doctor.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.35 }}
          className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr] lg:items-start"
        >
          <div className="mx-auto w-full max-w-[240px] lg:mx-0">
            {doctor.image && (
              <img
                src={doctor.image}
                alt={`${doctor.name}, ${role}`}
                className="aspect-square w-full rounded-3xl object-cover ring-1 ring-ink-100"
                loading="lazy"
              />
            )}
            {doctor.credentials && (
              <p className="mt-3 text-center text-xs font-semibold uppercase tracking-wide text-brand-600 lg:text-left">
                {t(doctor.credentials)}
              </p>
            )}
          </div>

          <div>
            <h3 className="text-2xl font-bold text-ink-950 sm:text-3xl">{doctor.name}</h3>
            <p className="mt-1 font-semibold text-brand-700">{role}</p>

            {doctor.quote && (
              <blockquote className="mt-6 border-l-4 border-brand-400 pl-5 text-lg leading-relaxed text-ink-700">
                “{t(doctor.quote)}”
              </blockquote>
            )}

            {doctor.bio && (
              <p className="mt-5 text-sm leading-relaxed text-ink-600">{t(doctor.bio)}</p>
            )}

            {focusAreas.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {focusAreas.map((specialty) => (
                  <li key={specialty}>
                    <span className="inline-flex rounded-full bg-ink-50 px-3 py-1 text-xs font-medium text-ink-600">
                      {specialty}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              {contact && (
                <a
                  href={contact.href}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700 transition-colors hover:border-brand-300 hover:text-brand-700"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {contact.value}
                </a>
              )}
              <ButtonLink
                to={
                  contact
                    ? appointmentPath({ clinic: 'lehel-20' })
                    : path('appointment')
                }
                size="sm"
              >
                <CalendarHeart className="h-4 w-4" aria-hidden="true" />
                Book with {doctor.name.split(' ').slice(-1)[0]}
              </ButtonLink>
              <Link
                to={path('team')}
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
              >
                Full team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </Section>
  )
}
