import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Section, SectionHeading } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { fadeInUp, viewportOnce } from '@/lib/motion'

import { useI18n } from '@/i18n/useI18n'

export function HeritageStory() {
  const { path } = useI18n()

  return (
    <Section tone="default">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-800 to-brand-950 p-10 text-white shadow-card"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-200">
            Since 1981
          </p>
          <p className="mt-6 font-display text-4xl font-extrabold leading-tight">
            45+ years caring for Debrecen’s animals
          </p>
          <div className="mt-8 space-y-3 border-t border-white/15 pt-8 text-sm text-brand-100/90">
            <p>
              <span className="font-bold text-white">2006</span> — Nógrádi 17 opens
            </p>
            <p>
              <span className="font-bold text-white">2013</span> — Lehel specialty clinic
            </p>
            <p>
              <span className="font-bold text-white">2021</span> — New building: CT, OR, oncology
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <SectionHeading
            align="left"
            eyebrow="Our story"
            title="A family practice Debrecen has trusted for generations"
            description="What began as state-framework animal hospital care became a family institution — continued today by the founders’ children and their partners."
            className="max-w-none"
          />
          <div className="mt-6 space-y-4 text-ink-600">
            <p>
              Dr. Nagy Elek (1947–2022) devoted his life to small-animal medicine in
              Debrecen and built the foundation on which Net Vet still stands. His son,
              <strong className="font-semibold text-ink-800"> Dr. Nagy Zsolt</strong>,
              co-founded Net Vet Kft. in 2003 and opened Nógrádi Mátyás utca 17 in May
              2006.
            </p>
            <blockquote className="border-l-4 border-brand-300 pl-5 italic text-ink-700">
              “My goal is for Net Vet to remain a place where high-level professional
              work, continuous development, and empathetic patient care go hand in hand.”
              <footer className="mt-2 not-italic text-sm font-semibold text-brand-700">
                — Dr. Nagy Zsolt, Managing Director
              </footer>
            </blockquote>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to={path('about')} variant="outline">
              Read our full story
            </ButtonLink>
            <Link
              to={path('team')}
              className="inline-flex items-center text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              Meet our veterinarians →
            </Link>
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
