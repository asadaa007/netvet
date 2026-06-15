import { motion } from 'framer-motion'
import { Section, SectionHeading } from '@/components/ui/Section'
import { processSteps } from '@/data/stats'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'

export function ProcessSteps() {
  return (
    <Section tone="muted">
      <SectionHeading
        eyebrow="Simple & stress-free"
        title="Getting care is easy"
        description="We’ve removed the friction so you can focus on what matters — your pet’s health."
      />

      <motion.ol
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative mt-14 grid gap-10 md:grid-cols-3"
      >
        {/* Connecting line on desktop */}
        <div
          className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent md:block"
          aria-hidden="true"
        />
        {processSteps.map((step) => {
          const Icon = step.icon
          return (
            <motion.li
              key={step.step}
              variants={fadeInUp}
              className="relative flex flex-col items-center text-center"
            >
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-card ring-1 ring-brand-100">
                <Icon className="h-6 w-6" aria-hidden="true" />
                <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                  {step.step}
                </span>
              </span>
              <h3 className="mt-5 text-lg font-bold text-ink-950">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-600">
                {step.description}
              </p>
            </motion.li>
          )
        })}
      </motion.ol>
    </Section>
  )
}
