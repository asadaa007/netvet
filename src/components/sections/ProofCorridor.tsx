import { motion } from 'framer-motion'
import { Award, HeartHandshake, MapPin, ScanLine } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/Section'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'

type ProofPanel = {
  icon: LucideIcon
  title: string
  description: string
  fact: string
}

const panels: ProofPanel[] = [
  {
    icon: Award,
    title: '45 years in Debrecen',
    description:
      'Animal-health care that began in a state hospital setting and grew into the family-run institute we are today.',
    fact: 'Est. continuous service since 1981',
  },
  {
    icon: HeartHandshake,
    title: 'Still family-run',
    description:
      'Founded by Dr. Nagy Elek; continued by the next generation of veterinarians and their partners across three clinics.',
    fact: 'Founded as Net Vet Kft. in 2003',
  },
  {
    icon: ScanLine,
    title: 'Diagnosis without delay',
    description:
      'Our own GE Brightspeed CT and Samsung V8 ultrasound mean advanced imaging on site — not weeks of waiting.',
    fact: 'On-site CT, ultrasound & X-ray',
  },
  {
    icon: MapPin,
    title: 'Three clinics, one standard',
    description:
      'Primary care and CT at Nógrádi 17, surgery and oncology at Nógrádi 22, specialty care at Lehel 20.',
    fact: '3 locations across Debrecen',
  },
]

export function ProofCorridor() {
  return (
    <section aria-label="Why families trust Net Vet" className="bg-ink-950 py-16 text-white sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Built over generations"
          title="Trusted care, equipped for today"
          description="Four decades of experience — and the modern diagnostics to match."
          invert
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {panels.map((panel) => {
            const Icon = panel.icon
            return (
              <motion.li
                key={panel.title}
                variants={fadeInUp}
                className="min-w-[85vw] shrink-0 snap-start rounded-3xl border border-white/10 bg-white/5 p-7 sm:min-w-[320px] lg:min-w-[280px]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600/20 text-brand-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{panel.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">
                  {panel.description}
                </p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-brand-300">
                  {panel.fact}
                </p>
              </motion.li>
            )
          })}
        </motion.ul>
      </Container>
    </section>
  )
}
