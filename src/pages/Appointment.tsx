import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ButtonAnchor } from '@/components/ui/Button'
import { AppointmentForm } from '@/components/forms/AppointmentForm'
import { AppointmentPageNav } from '@/components/sections/appointment/AppointmentPageNav'
import { AppointmentSpecialistGuide } from '@/components/sections/appointment/AppointmentSpecialistGuide'
import { AppointmentClinicGuide } from '@/components/sections/appointment/AppointmentClinicGuide'
import { AppointmentBookingSidebar } from '@/components/sections/appointment/AppointmentBookingSidebar'
import { AppointmentPrefillBanner } from '@/components/sections/appointment/AppointmentPrefillBanner'
import { siteConfig } from '@/config/site'
import { breadcrumbSchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

export default function Appointment() {
  const { t, path } = useI18n()

  return (
    <>
      <Seo
        title={t('pages.appointment.seo.title')}
        description={t('pages.appointment.seo.description')}
        jsonLd={breadcrumbSchema([
          { name: t('nav.home'), path: path('home') },
          { name: t('nav.appointment'), path: path('appointment') },
        ])}
      />
      <PageMasthead
        label={t('pages.appointment.masthead.label')}
        title={t('pages.appointment.masthead.title')}
        description={t('pages.appointment.masthead.description')}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('nav.appointment') },
        ]}
        tone="heritage"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <ButtonAnchor href="#booking-form" size="lg">
            {t('common.requestAppointment')}
          </ButtonAnchor>
          <ButtonAnchor
            href={siteConfig.emergencyPhoneHref}
            variant="outline"
            size="lg"
          >
            {t('common.callOnCall')} — {siteConfig.emergencyPhone}
          </ButtonAnchor>
        </div>
      </PageMasthead>

      <AppointmentPageNav />
      <AppointmentSpecialistGuide />
      <AppointmentClinicGuide />

      <Section tone="heritage" id="booking-form" className="scroll-mt-28">
        <SectionLabel
          label={t('pages.appointment.form.label')}
          title={t('pages.appointment.form.title')}
          description={t('pages.appointment.form.description')}
        />

        <div className="ds-section-body">
          <AppointmentPrefillBanner />

          <div className="grid min-w-0 items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,22rem)] lg:gap-12 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,24rem)]">
            <div className="order-2 min-w-0 lg:order-1">
              <AppointmentForm />
            </div>
            <div className="order-1 min-w-0 lg:order-2">
              <AppointmentBookingSidebar />
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
