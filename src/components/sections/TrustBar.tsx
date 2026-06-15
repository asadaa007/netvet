import { motion } from 'framer-motion'
import { Award, HeartHandshake, MapPin, ScanLine, PhoneCall } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'

type TrustPoint = {
  icon: LucideIcon
  label: string
}

/**
 * Slim band of real, verifiable proof points placed directly under the hero.
 * No reviews or ratings are invented — only facts about the practice.
 */
const trustPoints: TrustPoint[] = [
  { icon: Award, label: '45+ years of care' },
  { icon: HeartHandshake, label: 'Family-run practice' },
  { icon: MapPin, label: '3 Debrecen clinics' },
  { icon: ScanLine, label: 'Own CT & imaging' },
  { icon: PhoneCall, label: 'On-call after hours' },
]

export function TrustBar() {
  return (
    <section
      aria-label="Why families trust Net Vet"
      className="border-y border-ink-100 bg-ink-50/60"
    >
      <Container className="py-6">
        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12"
        >
          {trustPoints.map((point) => {
            const Icon = point.icon
            return (
              <motion.li
                key={point.label}
                variants={fadeInUp}
                className="flex items-center gap-2.5 text-sm font-semibold text-ink-700"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {point.label}
              </motion.li>
            )
          })}
        </motion.ul>
      </Container>
    </section>
  )
}
