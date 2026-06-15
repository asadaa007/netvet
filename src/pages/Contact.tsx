import { Link } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { Section } from '@/components/ui/Section'
import { ContactForm } from '@/components/forms/ContactForm'
import { EmergencyStrip } from '@/components/sections/EmergencyStrip'
import { ClinicRegistry } from '@/components/sections/ClinicRegistry'
import { siteConfig } from '@/config/site'
import { breadcrumbSchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

export default function Contact() {
  const { t, path } = useI18n()

  return (
    <>
      <Seo
        title={t('pages.contact.seo.title')}
        description={t('pages.contact.seo.description')}
        jsonLd={breadcrumbSchema([
          { name: t('nav.home'), path: path('home') },
          { name: t('nav.contact'), path: path('contact') },
        ])}
      />
      <PageMasthead
        label={t('pages.contact.masthead.label')}
        title={t('pages.contact.masthead.title')}
        description={t('pages.contact.masthead.description')}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('nav.contact') },
        ]}
      />

      <Section tone="default">
        <EmergencyStrip />

        <div className="mt-12">
          <ClinicRegistry />
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-semibold text-heritage-900">
              {t('pages.contact.message.title')}
            </h2>
            <p className="mt-3 text-clinical-600">
              {t('pages.contact.message.intro')}{' '}
              <Link
                to={path('appointment')}
                className="font-semibold text-heritage-700 underline-offset-4 hover:underline"
              >
                {t('pages.contact.message.formLink')}
              </Link>{' '}
              {t('pages.contact.message.introSuffix')}
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside>
            <iframe
              title={t('pages.contact.mapTitle', { name: siteConfig.name })}
              src={siteConfig.mapEmbedUrl}
              className="h-full min-h-80 w-full border border-parchment-200"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </aside>
        </div>
      </Section>
    </>
  )
}
