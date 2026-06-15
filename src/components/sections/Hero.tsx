import { motion } from 'framer-motion'
import { CalendarHeart, Phone, ShieldCheck } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { ButtonLink, ButtonAnchor } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { fadeInUp, staggerContainer } from '@/lib/motion'
import { siteConfig } from '@/config/site'

import { useI18n } from '@/i18n/useI18n'

const proofPoints = [
  'Est. 1981',
  'Family-run',
  '3 Debrecen clinics',
  'GE CT on site',
  'On-call after hours',
]

export function Hero() {
  const { path } = useI18n()

  return (
    <section className="relative overflow-hidden border-b border-ink-100 bg-[linear-gradient(180deg,#f8fbfb_0%,#ffffff_100%)]">
      <Container className="relative py-16 lg:py-24">
        <div className="mx-auto max-w-4xl text-center lg:text-left">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:max-w-3xl"
          >
            <motion.div variants={fadeInUp}>
              <Badge tone="heritage" className="px-4 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                45 years of family-run care in Debrecen
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="mt-6 text-4xl sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              When your pet needs care, you should not have to wonder if you are in
              the{' '}
              <span className="text-gradient">right place</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-600 lg:mx-0"
            >
              For 45 years, one Debrecen family has cared for this city’s animals —
              with modern CT and ultrasound imaging, specialist surgeons, and three
              clinics built for every stage of need.
            </motion.p>

            <motion.ul
              variants={fadeInUp}
              className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-2 lg:mx-0 lg:justify-start"
            >
              {proofPoints.map((point) => (
                <li
                  key={point}
                  className="rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-700 shadow-sm"
                >
                  {point}
                </li>
              ))}
            </motion.ul>

            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
            >
              <ButtonLink to={`${path('home')}#care-path`} size="lg">
                <CalendarHeart className="h-5 w-5" aria-hidden="true" />
                Find the right clinic
              </ButtonLink>
              <ButtonAnchor
                href={siteConfig.phoneHref}
                variant="outline"
                size="lg"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {siteConfig.phone}
              </ButtonAnchor>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="mt-6 text-sm text-ink-500"
            >
              Outside opening hours?{' '}
              <a
                href={siteConfig.emergencyPhoneHref}
                className="font-semibold text-accent-700 hover:text-accent-800"
              >
                Call our on-call line — {siteConfig.emergencyPhone}
              </a>
            </motion.p>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
