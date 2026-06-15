import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { ServiceCard } from './ServiceCard'
import { services } from '@/data/netvet'
import { staggerContainer, viewportOnce } from '@/lib/motion'

import { useI18n } from '@/i18n/useI18n'

type ServicesSectionProps = {
  /** Show only the first N services (used for the homepage preview). */
  limit?: number
  detailed?: boolean
  showCta?: boolean
  tone?: 'default' | 'muted'
}

export function ServicesSection({
  limit,
  detailed = false,
  showCta = false,
  tone = 'muted',
}: ServicesSectionProps) {
  const { path } = useI18n()
  const list = limit ? services.slice(0, limit) : services

  return (
    <Section id="services" tone={tone}>
      <SectionHeading
        eyebrow="What we do"
        title="Complete care across our Debrecen clinics"
        description="From vaccinations and imaging diagnostics to surgery and specialist orthopedic, eye, and dental care — delivered by an experienced, family-run team."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {list.map((service) => (
          <ServiceCard key={service.slug} service={service} detailed={detailed} />
        ))}
      </motion.div>

      {showCta && (
        <div className="mt-10 flex justify-center">
          <ButtonLink to={path('services')} variant="outline" size="lg">
            View all services
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </ButtonLink>
        </div>
      )}
    </Section>
  )
}
