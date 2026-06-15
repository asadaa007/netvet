import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { PricingPanel } from '@/components/sections/pricing/PricingPanel'
import { getPricingFaqs } from '@/data/netvet'
import { breadcrumbSchema, faqSchemaFromNetvet } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

export default function Pricing() {
  const { t, path, locale } = useI18n()

  return (
    <>
      <Seo
        title={t('pages.pricing.seo.title')}
        description={t('pages.pricing.seo.description')}
        jsonLd={[
          breadcrumbSchema([
            { name: t('nav.home'), path: path('home') },
            { name: t('pages.pricing.seo.title'), path: path('pricing') },
          ]),
          faqSchemaFromNetvet(getPricingFaqs(), locale),
        ]}
      />
      <PageMasthead
        label={t('pages.pricing.masthead.label')}
        title={t('pages.pricing.masthead.title')}
        description={t('pages.pricing.masthead.description')}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('pages.pricing.masthead.label') },
        ]}
        tone="clinical"
      />
      <PricingPanel />
    </>
  )
}
