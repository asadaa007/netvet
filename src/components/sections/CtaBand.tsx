import { motion } from 'framer-motion'
import { CalendarHeart, Phone, Mail } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { ButtonLink, ButtonAnchor } from '@/components/ui/Button'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'
import { siteConfig } from '@/config/site'
import { useI18n } from '@/i18n/useI18n'

export function CtaBand() {
  const { path } = useI18n()

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 px-6 py-14 text-center shadow-glow sm:px-12 sm:py-20"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:32px_32px] opacity-20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
            aria-hidden="true"
          />
          <motion.h2
            variants={fadeInUp}
            className="relative mx-auto max-w-2xl text-3xl font-bold text-white sm:text-4xl"
          >
            However you prefer to reach us — we are ready.
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="relative mx-auto mt-4 max-w-xl text-lg text-brand-50/90"
          >
            Request an appointment by email, call during opening hours, or use our
            on-call line after hours. We respond within one business day.
          </motion.p>
          <motion.div
            variants={fadeInUp}
            className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <ButtonLink
              to={path('appointment')}
              size="lg"
              variant="accent"
              className="w-full sm:w-auto"
            >
              <CalendarHeart className="h-5 w-5" aria-hidden="true" />
              Request an appointment
            </ButtonLink>
            <ButtonAnchor
              href={`mailto:${siteConfig.emails.appointments}`}
              size="lg"
              className="w-full bg-white text-brand-700 hover:bg-brand-50 sm:w-auto"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
              Email us
            </ButtonAnchor>
            <ButtonAnchor
              href={siteConfig.phoneHref}
              size="lg"
              variant="outline"
              className="w-full border-white/30 bg-transparent text-white hover:bg-white/10 sm:w-auto"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {siteConfig.phone}
            </ButtonAnchor>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
