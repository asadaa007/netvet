import { motion } from 'framer-motion'
import { ScanLine, Activity, Stethoscope, Building2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Section, SectionHeading } from '@/components/ui/Section'
import { equipment, facilities, t } from '@/data/netvet'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'
import { useI18n } from '@/i18n/useI18n'

const featuredEquipmentIds = ['ct', 'ultrasound', 'xray', 'dental-xray']

export function FacilityShowcase() {
  const { servicePath, path } = useI18n()
  const featured = equipment.filter((item) =>
    featuredEquipmentIds.includes(item.id),
  )
  const nogradi22 = facilities.find((f) => f.id === 'nogradi-22-surgery')

  return (
    <Section tone="brand">
      <SectionHeading
        eyebrow="Inside our clinics"
        title="Advanced care, made understandable"
        description="The equipment is sophisticated — the experience does not have to be frightening. Here is what is on site in Debrecen."
        invert
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-12 grid gap-5 sm:grid-cols-2"
      >
        {featured.map((item) => (
          <motion.article
            key={item.id}
            variants={fadeInUp}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-brand-200">
              <ScanLine className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-white">{t(item.name)}</h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-100/80">
              {t(item.description)}
            </p>
            {item.id === 'ct' && (
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-brand-200">
                GE Brightspeed 16-slice · Nógrádi 22
              </p>
            )}
            {item.id === 'ultrasound' && (
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-brand-200">
                Samsung V8 · Cardiology & abdominal imaging
              </p>
            )}
          </motion.article>
        ))}
      </motion.div>

      {nogradi22 && (
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-7 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-brand-200">
              <Building2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-xl font-bold text-white">{t(nogradi22.name)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-100/80">
                {t(nogradi22.description)}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {(nogradi22.features ?? []).map((feature) => (
                  <li key={feature.en}>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-brand-100">
                      <Activity className="h-3 w-3" aria-hidden="true" />
                      {t(feature)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-8 flex flex-wrap items-center gap-4"
      >
        <Link
          to={servicePath('kepalkoto-diagnosztika')}
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-800 transition-colors hover:bg-brand-50"
        >
          <Stethoscope className="h-4 w-4" aria-hidden="true" />
          Explore imaging services
        </Link>
        <Link
          to={path('about')}
          className="text-sm font-semibold text-brand-100 hover:text-white"
        >
          Read our clinic story →
        </Link>
      </motion.div>
    </Section>
  )
}
