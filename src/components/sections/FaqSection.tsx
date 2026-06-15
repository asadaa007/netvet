import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { cn } from '@/lib/utils'
import { faqs } from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const { t, nt } = useI18n()

  return (
    <Section tone="default" decor="faq">
      <SectionLabel
        label={t('sections.faq.label')}
        title={t('sections.faq.title')}
        description={t('sections.faq.description')}
      />

      <div className="ds-section-body max-w-3xl divide-y divide-parchment-200 border border-parchment-200">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index
          const panelId = `faq-panel-${index}`
          const buttonId = `faq-button-${index}`
          const question = nt(faq.question)
          const answer = nt(faq.answer)
          return (
            <div key={faq.id}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-start justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-parchment-100/80"
                >
                  <span className="text-base font-semibold text-heritage-900">
                    {question}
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
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm leading-relaxed text-clinical-600">
                      {answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
