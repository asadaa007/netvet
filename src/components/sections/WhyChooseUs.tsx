import { motion } from 'framer-motion'
import {
  HeartHandshake,
  Microscope,
  MapPin,
  Award,
  Sparkles,
  Mail,
} from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'

const reasons = [
  {
    icon: Award,
    title: '45 years of experience',
    description:
      'Animal-health care in Debrecen with a 45-year history, continuously developed in both expertise and equipment.',
  },
  {
    icon: HeartHandshake,
    title: 'A family practice',
    description:
      'Built on family roots and continued by a new generation of veterinarians and their partners.',
  },
  {
    icon: Microscope,
    title: 'Our own imaging',
    description:
      'On-site CT, ultrasound, and X-ray let us diagnose accurately and begin treatment quickly.',
  },
  {
    icon: Sparkles,
    title: 'Specialty expertise',
    description:
      'Dedicated orthopedic, ophthalmic, and dental specialists at our Lehel street clinic.',
  },
  {
    icon: MapPin,
    title: 'Three Debrecen locations',
    description:
      'Primary care, surgery, and specialty care across three clinics in the city.',
  },
  {
    icon: Mail,
    title: 'Prepared, personal care',
    description:
      'Share your pet’s history and images beforehand so every visit is focused and efficient.',
  },
]

const image =
  'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1000&q=80'

export function WhyChooseUs() {
  return (
    <Section tone="default">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-last lg:order-first"
        >
          <div className="overflow-hidden rounded-[2rem] shadow-card ring-1 ring-ink-100">
            <img
              src={image}
              alt="A veterinary nurse comforting a cat in a bright, modern clinic"
              className="h-[440px] w-full object-cover"
              loading="lazy"
              width={1000}
              height={880}
            />
          </div>
          <div className="absolute -bottom-6 right-6 max-w-[15rem] rounded-2xl bg-brand-600 p-5 text-white shadow-glow">
            <p className="text-3xl font-bold">45+</p>
            <p className="mt-1 text-sm text-brand-50">
              years caring for Debrecen’s animals
            </p>
          </div>
        </motion.div>

        <div>
          <SectionHeading
            align="left"
            eyebrow="Why families choose Net Vet"
            title="Trusted care, built on experience and family"
            description="We pair 45 years of veterinary experience with modern diagnostics and genuine, personal care across our Debrecen clinics."
            className="max-w-none"
          />

          <motion.ul
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2"
          >
            {reasons.map((reason) => {
              const Icon = reason.icon
              return (
                <motion.li
                  key={reason.title}
                  variants={fadeInUp}
                  className="flex gap-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink-950">
                      {reason.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-600">
                      {reason.description}
                    </p>
                  </div>
                </motion.li>
              )
            })}
          </motion.ul>
        </div>
      </div>
    </Section>
  )
}
