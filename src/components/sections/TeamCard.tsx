import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Clock, Phone, CalendarHeart } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { fadeInUp } from '@/lib/motion'
import {
  getDoctorFocusAreas,
  getDoctorPrimaryContact,
  getDoctorRole,
  t,
  type Doctor,
} from '@/data/netvet'

import { useI18n } from '@/i18n/useI18n'

type TeamCardProps = {
  doctor: Doctor
  detailed?: boolean
}

export function TeamCard({ doctor, detailed = false }: TeamCardProps) {
  const { path } = useI18n()
  const role = getDoctorRole(doctor)
  const focusAreas = getDoctorFocusAreas(doctor)
  const contact = getDoctorPrimaryContact(doctor)
  const consultingHours = doctor.consultingHours
    ? t(doctor.consultingHours)
    : undefined

  return (
    <motion.article
      variants={fadeInUp}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-100">
        {doctor.image && (
          <img
            src={doctor.image}
            alt={`Portrait of ${doctor.name}, ${role}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        )}
        {doctor.credentials && (
          <div className="absolute left-4 top-4">
            <Badge tone="inverted" className="backdrop-blur">
              {t(doctor.credentials)}
            </Badge>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-ink-950">{doctor.name}</h3>
        <p className="mt-0.5 text-sm font-semibold text-brand-600">{role}</p>
        {detailed && doctor.bio && (
          <p className="mt-3 text-sm leading-relaxed text-ink-600">
            {t(doctor.bio)}
          </p>
        )}
        {focusAreas.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {focusAreas.map((specialty) => (
              <li key={specialty}>
                <span className="inline-flex rounded-full bg-ink-50 px-2.5 py-1 text-xs font-medium text-ink-600">
                  {specialty}
                </span>
              </li>
            ))}
          </ul>
        )}

        {detailed && (consultingHours || contact) && (
          <div className="mt-auto space-y-3 border-t border-ink-100 pt-4">
            {consultingHours && (
              <p className="flex items-center gap-2 text-xs font-medium text-ink-600">
                <Clock className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                {consultingHours}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {contact && (
                <a
                  href={contact.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-xs font-semibold text-ink-700 transition-colors hover:border-brand-300 hover:text-brand-700"
                  aria-label={`Call ${doctor.name} at ${contact.value}`}
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {contact.value}
                </a>
              )}
              <Link
                to={path('appointment')}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
              >
                <CalendarHeart className="h-3.5 w-3.5" aria-hidden="true" />
                Book
                <span className="sr-only"> an appointment with {doctor.name}</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </motion.article>
  )
}
