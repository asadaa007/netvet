import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { fadeInUp, staggerContainer } from '@/lib/motion'

type Crumb = { label: string; href?: string }

type PageHeroProps = {
  eyebrow?: string
  title: string
  description?: string
  breadcrumbs?: Crumb[]
  children?: ReactNode
}

/** Consistent inner-page header with breadcrumbs and a soft brand backdrop. */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-ink-100 bg-ink-50">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:32px_32px] opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative py-14 sm:py-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {breadcrumbs && (
            <motion.nav
              variants={fadeInUp}
              aria-label="Breadcrumb"
              className="mb-5"
            >
              <ol className="flex flex-wrap items-center gap-1 text-sm text-ink-500">
                {breadcrumbs.map((crumb, i) => (
                  <li key={crumb.label} className="flex items-center gap-1">
                    {crumb.href ? (
                      <Link
                        to={crumb.href}
                        className="font-medium transition-colors hover:text-brand-600"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="font-semibold text-ink-700">
                        {crumb.label}
                      </span>
                    )}
                    {i < breadcrumbs.length - 1 && (
                      <ChevronRight
                        className="h-4 w-4 text-ink-300"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                ))}
              </ol>
            </motion.nav>
          )}
          {eyebrow && (
            <motion.p
              variants={fadeInUp}
              className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-600"
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl lg:text-[3.25rem] lg:leading-[1.05]"
          >
            {title}
          </motion.h1>
          {description && (
            <motion.p
              variants={fadeInUp}
              className="mt-5 text-lg leading-relaxed text-ink-600"
            >
              {description}
            </motion.p>
          )}
          {children && <motion.div variants={fadeInUp} className="mt-8">{children}</motion.div>}
        </motion.div>
      </Container>
    </section>
  )
}
