import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { DocPhoto } from '@/components/ui/DocPhoto'
import { ButtonLink } from '@/components/ui/Button'
import { siteImages } from '@/config/images'
import { clinics, getServicesByClinic } from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'
import { siteConfig } from '@/config/site'

const clinicPhotoKeys = {
  'nogradi-17': 'nogradi17',
  'nogradi-22': 'nogradi22',
  'lehel-20': 'lehel20',
} as const

const clinicPhotoVariants: Record<string, 'heritage' | 'clinical'> = {
  'nogradi-17': 'heritage',
  'nogradi-22': 'clinical',
  'lehel-20': 'heritage',
}

export function ClinicTriptych() {
  const { nt, path, t } = useI18n()
  const [activeId, setActiveId] = useState(clinics[0]?.id ?? '')

  const active = clinics.find((c) => c.id === activeId) ?? clinics[0]
  if (!active) return null

  const services = getServicesByClinic(active.id)
  const photoKey = clinicPhotoKeys[active.id as keyof typeof clinicPhotoKeys]

  return (
    <Section id="clinics" tone="default" decor="clinics" className="scroll-mt-28">
      <SectionLabel
        label={t('sections.clinicTriptych.label')}
        title={t('sections.clinicTriptych.title')}
        description={t('sections.clinicTriptych.description')}
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="space-y-0 border border-parchment-200">
          {clinics.map((clinic) => {
            const isActive = clinic.id === activeId
            return (
              <button
                key={clinic.id}
                type="button"
                onClick={() => setActiveId(clinic.id)}
                aria-pressed={isActive}
                className={`flex w-full flex-col items-start border-b border-parchment-200 px-6 py-5 text-left transition-colors last:border-b-0 ${
                  isActive
                    ? 'bg-parchment-100'
                    : 'bg-parchment-50 hover:bg-parchment-100/60'
                }`}
              >
                <span className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                  {clinic.address.street}
                </span>
                <span className="mt-1 text-lg font-semibold text-heritage-900">
                  {nt(clinic.role)}
                </span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {photoKey && (
              <DocPhoto
                variant={clinicPhotoVariants[active.id] ?? 'heritage'}
                aspect="wide"
                src={siteImages.clinics[active.id as keyof typeof siteImages.clinics]}
                alt={t(`sections.clinicTriptych.photos.${photoKey}.alt`)}
                label={active.address.formatted}
                caption={t(`sections.clinicTriptych.photos.${photoKey}.caption`)}
              />
            )}

            <div className="mt-8 space-y-4">
              <p className="text-base leading-relaxed text-clinical-600">
                {nt(active.description)}
              </p>

              {active.directions && (
                <p className="border-l-2 border-heritage-400 pl-4 text-sm leading-relaxed text-clinical-600">
                  {nt(active.directions)}
                </p>
              )}

              <div>
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                  {t('sections.clinicTriptych.servicesAtLocation')}
                </p>
                <ul className="mt-3 space-y-2">
                  {services.map((service) => (
                    <li
                      key={service.id}
                      className="flex items-baseline justify-between gap-4 border-b border-parchment-200 py-2 text-sm"
                    >
                      <span className="font-medium text-heritage-900">
                        {nt(service.name)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                <ButtonLink
                  to={`${path('appointment')}?clinic=${active.id}`}
                  size="md"
                >
                  {t('common.requestAppointmentShort')}
                </ButtonLink>
                <Link
                  to={path('contact')}
                  className="inline-flex items-center text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
                >
                  {t('common.contact')} →
                </Link>
              </div>

              {active.id === 'nogradi-17' && (
                <p className="text-xs text-clinical-500">
                  {t('sections.clinicTriptych.onCallAfterHours')}{' '}
                  <a
                    href={siteConfig.emergencyPhoneHref}
                    className="font-semibold text-signal-red"
                  >
                    {siteConfig.emergencyPhone}
                  </a>
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  )
}
