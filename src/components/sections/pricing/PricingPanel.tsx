import { Link } from 'react-router-dom'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { PriceRow, PriceTable } from '@/data/netvet/types'
import {
  getClinicById,
  getPriceTablesBySection,
  getPricingFaqs,
  getServiceById,
  pricingMeta,
} from '@/data/netvet'
import { siteConfig } from '@/config/site'
import { formatPriceHuf } from '@/lib/formatPrice'
import { ButtonLink } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { cn } from '@/lib/utils'
import { useI18n } from '@/i18n/useI18n'

const unpublishedServiceIds = [
  'orthopedics',
  'ophthalmology',
  'dentistry',
  'pet-grooming',
  'pet-shop',
] as const

function PriceAmount({
  amount,
  locale,
}: {
  amount: number | null | undefined
  locale: 'hu' | 'en'
}) {
  if (amount == null) {
    return <span className="text-clinical-400">—</span>
  }
  return <span className="font-mono text-sm text-heritage-900">{formatPriceHuf(amount, locale)}</span>
}

function PriceRowBlock({ row, table }: { row: PriceRow; table: PriceTable }) {
  const { t, nt, path, servicePath, locale } = useI18n()
  const service = getServiceById(row.serviceId ?? table.serviceId ?? '')
  const clinics = (row.clinicIds ?? table.clinicIds ?? [])
    .map((id) => getClinicById(id))
    .filter(Boolean)

  if (row.columns && row.columns.length > 0) {
    return (
      <tr className="align-top">
        <td className="px-4 py-4 sm:px-6">
          <p className="font-medium text-heritage-900">{nt(row.name)}</p>
          {row.note && <p className="mt-1 text-xs text-clinical-500">{nt(row.note)}</p>}
          {row.requiresConsultation && (
            <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-signal-amber">
              {t('pages.pricing.consultationRequired')}
            </p>
          )}
          {service && (
            <Link
              to={servicePath(service.slug)}
              className="mt-2 inline-block text-xs font-semibold text-heritage-700 underline-offset-4 hover:underline"
            >
              {nt(service.name)} →
            </Link>
          )}
          {clinics.length > 0 && (
            <p className="mt-2 space-y-1">
              {clinics.map((clinic) => (
                <Link
                  key={clinic!.id}
                  to={`${path('locations')}#${clinic!.id}`}
                  className="block font-mono text-xs text-clinical-500 hover:text-heritage-700"
                >
                  {clinic!.address.street}
                </Link>
              ))}
            </p>
          )}
        </td>
        {row.columns.map((column) => (
          <td key={column.key} className="px-3 py-4 text-right sm:px-4">
            <p className="font-mono text-[0.65rem] uppercase text-clinical-400">{nt(column.label)}</p>
            <p className="mt-1">
              <PriceAmount amount={column.amountHuf} locale={locale} />
            </p>
          </td>
        ))}
      </tr>
    )
  }

  return (
    <tr className="align-top">
      <td className="px-4 py-4 sm:px-6">
        <p className="font-medium text-heritage-900">{nt(row.name)}</p>
        {row.note && <p className="mt-1 text-xs text-clinical-500">{nt(row.note)}</p>}
        {row.requiresConsultation && (
          <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-signal-amber">
            {t('pages.pricing.consultationRequired')}
          </p>
        )}
        {service && (
          <Link
            to={servicePath(service.slug)}
            className="mt-2 inline-block text-xs font-semibold text-heritage-700 underline-offset-4 hover:underline"
          >
            {nt(service.name)} →
          </Link>
        )}
      </td>
      <td className="px-4 py-4 text-right sm:px-6">
        <PriceAmount amount={row.amountHuf} locale={locale} />
      </td>
    </tr>
  )
}

function PriceTableBlock({ table }: { table: PriceTable }) {
  const { nt, servicePath } = useI18n()
  const linkedService = table.serviceId ? getServiceById(table.serviceId) : undefined

  return (
    <article className="border border-parchment-200 bg-white">
      <header className="border-b border-parchment-200 bg-parchment-50 px-4 py-4 sm:px-6">
        <h3 className="text-lg font-semibold text-heritage-900">{nt(table.title)}</h3>
        {table.description && (
          <p className="mt-2 text-sm text-clinical-600">{nt(table.description)}</p>
        )}
        {linkedService && (
          <p className="mt-3">
            <Link
              to={servicePath(linkedService.slug)}
              className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
            >
              {nt(linkedService.name)} →
            </Link>
          </p>
        )}
        {table.clinicIds && table.clinicIds.length > 0 && (
          <p className="mt-2 font-mono text-xs text-clinical-500">
            {table.clinicIds
              .map((id) => getClinicById(id)?.address.street ?? id)
              .join(' · ')}
          </p>
        )}
      </header>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <tbody className="divide-y divide-parchment-200">
            {table.rows.map((row) => (
              <PriceRowBlock key={row.id} row={row} table={table} />
            ))}
          </tbody>
        </table>
      </div>

      {table.disclaimer && (
        <p className="border-t border-parchment-200 px-4 py-3 text-xs leading-relaxed text-clinical-500 sm:px-6">
          {nt(table.disclaimer)}
        </p>
      )}
    </article>
  )
}

function PricingSection({
  sectionId,
  titleKey,
}: {
  sectionId: Parameters<typeof getPriceTablesBySection>[0]
  titleKey: string
}) {
  const { t } = useI18n()
  const tables = getPriceTablesBySection(sectionId)
  if (tables.length === 0) return null

  return (
    <section className="space-y-8">
      <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
        {t(titleKey)}
      </h2>
      <div className="space-y-8">
        {tables.map((table) => (
          <PriceTableBlock key={table.id} table={table} />
        ))}
      </div>
    </section>
  )
}

export function PricingPanel() {
  const { t, nt, path, servicePath } = useI18n()
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const pricingFaqs = getPricingFaqs()

  const contactChannels = [
    {
      key: 'general',
      label: t('pages.pricing.contact.general'),
      value: pricingMeta.inquiryEmail,
      href: `mailto:${pricingMeta.inquiryEmail}`,
    },
    {
      key: 'appointment',
      label: t('pages.pricing.contact.appointment'),
      value: 'netvetkftidopont@gmail.com',
      href: 'mailto:netvetkftidopont@gmail.com',
    },
    {
      key: 'specialty',
      label: t('pages.pricing.contact.specialty'),
      value: 'netvetlehel@gmail.com',
      href: 'mailto:netvetlehel@gmail.com',
    },
  ]

  return (
    <Section tone="default">
      <div className="ds-content-detail-stack">
        <section>
          <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
            {t('pages.pricing.sections.overview')}
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-clinical-700">
            <p>{nt(pricingMeta.effectiveFromLabel)}</p>
            <p>{nt(pricingMeta.includesVat)}</p>
            <p>{nt(pricingMeta.indicativeNote)}</p>
            <p>{nt(pricingMeta.inquiryNote)}</p>
          </div>
        </section>

        <PricingSection sectionId="consultation" titleKey="pages.pricing.sections.consultation" />
        <PricingSection sectionId="diagnostic" titleKey="pages.pricing.sections.diagnostic" />
        <PricingSection sectionId="surgery" titleKey="pages.pricing.sections.surgery" />
        <PricingSection sectionId="vaccination" titleKey="pages.pricing.sections.vaccination" />
        <PricingSection sectionId="emergency" titleKey="pages.pricing.sections.emergency" />

        <section>
          <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
            {t('pages.pricing.sections.unpublished')}
          </h2>
          <p className="mt-3 text-sm text-clinical-600">{t('pages.pricing.unpublishedIntro')}</p>
          <ul className="mt-4 divide-y divide-parchment-200 border border-parchment-200 bg-white">
            {unpublishedServiceIds.map((serviceId) => {
              const service = getServiceById(serviceId)
              if (!service) return null
              return (
                <li key={serviceId} className="px-4 py-4 sm:px-6">
                  <Link
                    to={servicePath(service.slug)}
                    className="font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {nt(service.name)}
                  </Link>
                  <p className="mt-1 text-sm text-clinical-600">{nt(service.summary)}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-signal-amber">
                    {t('pages.pricing.consultationRequired')}
                  </p>
                </li>
              )
            })}
          </ul>
        </section>

        <section>
          <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
            {t('pages.pricing.sections.payment')}
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-clinical-700">
            <p>{nt(pricingMeta.includesVat)}</p>
            <p>{nt(pricingMeta.paymentMethodsNote)}</p>
          </div>
        </section>

        <section>
          <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
            {t('pages.pricing.sections.contact')}
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            {contactChannels.map((channel) => (
              <li key={channel.key}>
                <p className="font-mono text-xs uppercase text-clinical-400">{channel.label}</p>
                <a
                  href={channel.href}
                  className="mt-1 inline-block font-semibold text-heritage-700 hover:text-heritage-800"
                >
                  {channel.value}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-clinical-500">
            {t('pages.pricing.emergencyNote')}{' '}
            <a
              href={siteConfig.emergencyPhoneHref}
              className="font-semibold text-signal-red hover:text-heritage-800"
            >
              {siteConfig.emergencyPhone}
            </a>
          </p>
        </section>

        <section>
          <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
            {t('pages.pricing.sections.faq')}
          </h2>
          <div className="mt-6 divide-y divide-parchment-200 border border-parchment-200">
            {pricingFaqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-start justify-between gap-6 px-4 py-4 text-left transition-colors hover:bg-parchment-100/80 sm:px-6"
                    >
                      <span className="text-base font-semibold text-heritage-900">
                        {nt(faq.question)}
                      </span>
                      <span
                        className={cn(
                          'mt-1 shrink-0 font-mono text-lg text-heritage-600 transition-transform duration-200',
                          isOpen && 'rotate-45',
                        )}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-4 text-sm leading-relaxed text-clinical-600 sm:px-6">
                          {nt(faq.answer)}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </section>

        <div className="flex flex-col gap-3 border-t border-parchment-200 pt-8 sm:flex-row sm:items-center">
          <ButtonLink to={path('appointment')} size="lg">
            {t('pages.pricing.appointmentCta')}
          </ButtonLink>
          <Link
            to={path('services')}
            className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
          >
            {t('pages.pricing.viewServices')}
          </Link>
        </div>
      </div>
    </Section>
  )
}
