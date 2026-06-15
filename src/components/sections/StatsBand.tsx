import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { stats } from '@/data/stats'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'

export function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-brand-950 py-16 text-white sm:py-20">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:36px_36px] opacity-[0.15]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative">
        <motion.dl
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4"
        >
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className="flex flex-col items-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brand-300">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <dd className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-sm text-brand-100/70">{stat.label}</dt>
              </motion.div>
            )
          })}
        </motion.dl>
      </Container>
    </section>
  )
}
