import { createElement } from 'react'
import { Check, ArrowRight, CalendarHeart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { fadeInUp } from '@/lib/motion'
import { t, type Service } from '@/data/netvet'
import { iconForServiceCategory } from '@/lib/serviceIcons'
import { useI18n } from '@/i18n/useI18n'

type ServiceCardProps = {
  service: Service
  detailed?: boolean
}

export function ServiceCard({ service, detailed = false }: ServiceCardProps) {
  const { servicePath, appointmentPath } = useI18n()
  const Icon = iconForServiceCategory(service.category)
  const title = t(service.name)
  const description = detailed
    ? t(service.description ?? service.summary)
    : t(service.summary)
  const features =
    service.procedures?.map((procedure) => t(procedure.name)) ?? []

  return (
    <motion.article
      id={detailed ? service.slug : undefined}
      variants={fadeInUp}
      className={cn(
        'group relative flex h-full flex-col rounded-3xl border bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow sm:p-7',
        service.featured
          ? 'border-brand-200 ring-1 ring-brand-100'
          : 'border-ink-100 hover:border-brand-200',
        detailed && 'scroll-mt-28',
      )}
    >
      {service.featured && (
        <span className="absolute right-5 top-5 rounded-full bg-accent-50 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-accent-700">
          Most requested
        </span>
      )}

      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
        {createElement(Icon, { className: 'h-6 w-6', 'aria-hidden': true })}
      </span>

      <h3 className="mt-5 text-xl font-bold text-ink-950">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-600">{description}</p>

      {detailed && features.length > 0 && (
        <ul className="mt-5 space-y-2.5">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm text-ink-700"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                aria-hidden="true"
              />
              {feature}
            </li>
          ))}
        </ul>
      )}

      {detailed && (
        <Link
          to={appointmentPath({ service: service.slug })}
          className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
        >
          <CalendarHeart className="h-4 w-4" aria-hidden="true" />
          Request appointment
          <span className="sr-only"> for {title}</span>
        </Link>
      )}

      {!detailed && (
        <Link
          to={servicePath(service.slug)}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
        >
          Learn more
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
          <span className="sr-only">about {title}</span>
        </Link>
      )}
    </motion.article>
  )
}
