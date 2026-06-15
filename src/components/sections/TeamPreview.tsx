import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { TeamCard } from './TeamCard'
import { getFeaturedDoctors } from '@/data/netvet'
import { staggerContainer, viewportOnce } from '@/lib/motion'

import { useI18n } from '@/i18n/useI18n'

export function TeamPreview() {
  const { path } = useI18n()

  return (
    <Section tone="default">
      <SectionHeading
        eyebrow="Meet your care team"
        title="Experienced veterinarians across our clinics"
        description="A family-run team of specialists and primary-care veterinarians — not a two-person clinic."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {getFeaturedDoctors().map((doctor) => (
          <TeamCard key={doctor.id} doctor={doctor} />
        ))}
      </motion.div>

      <div className="mt-10 flex justify-center">
        <ButtonLink to={path('team')} variant="outline" size="lg">
          Meet the full team
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </ButtonLink>
      </div>
    </Section>
  )
}
