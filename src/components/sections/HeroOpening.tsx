import { Container } from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { PetVectorBackground } from '@/components/ui/PetVectorBackground'
import { organization } from '@/data/netvet'
import { siteConfig } from '@/config/site'
import { siteImages } from '@/config/images'
import { useI18n } from '@/i18n/useI18n'

export function HeroOpening() {
  const { t, path, nt } = useI18n()

  return (
    <section className="relative overflow-hidden bg-parchment-50">
      {/* Pet-care photo — subject anchored to the right; copy sits on the left */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={siteImages.hero}
          alt=""
          className="h-full w-full object-cover object-[72%_42%] sm:object-[78%_center] lg:object-right lg:object-center"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-parchment-50 from-0% via-parchment-50/95 via-42% to-parchment-50/10 to-100% lg:via-48% lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-parchment-50 via-transparent to-parchment-50/40 sm:hidden" />
        <PetVectorBackground variant="hero" tone="light" className="z-[1]" />
      </div>

      <Container className="relative z-10 py-section lg:py-section-lg">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,34rem)_1fr] lg:gap-12 xl:grid-cols-[minmax(0,50rem)_1fr]">
          <div className="border border-parchment-200/90 bg-parchment-50/92 p-8 shadow-soft backdrop-blur-[2px] sm:p-10 lg:border-parchment-200/70 lg:bg-parchment-50/88 lg:p-12">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-heritage-600">
              {organization.yearsOfService} {t('common.years')} · {organization.city}
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.08] text-heritage-900 sm:text-5xl lg:text-[3.5rem]">
              {t('pages.home.hero.headline')}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-clinical-600">
              {nt(organization.description)} {t('pages.home.hero.taglineSuffix')}
            </p>

            <dl className="mt-8 grid gap-4 border-t border-parchment-200 pt-8 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                  {t('pages.home.hero.founded')}
                </dt>
                <dd className="mt-1 font-display text-2xl text-heritage-800">
                  {organization.foundedYear}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                  {t('pages.home.hero.clinics')}
                </dt>
                <dd className="mt-1 font-display text-2xl text-heritage-800">3</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                  {t('pages.home.hero.onSiteCt')}
                </dt>
                <dd className="mt-1 font-display text-2xl text-heritage-800">
                  GE Brightspeed 16
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink to={`${path('home')}#clinics`} size="lg">
                {t('pages.home.hero.findClinic')}
              </ButtonLink>
              <ButtonLink to={path('appointment')} variant="outline" size="lg">
                {t('common.requestAppointment')}
              </ButtonLink>
            </div>

            <p className="mt-6 text-sm text-clinical-500">
              {t('pages.home.hero.outsideHours')}{' '}
              <a
                href={siteConfig.emergencyPhoneHref}
                className="font-semibold text-signal-red hover:text-heritage-800"
              >
                {t('pages.home.hero.callOnCall')} — {siteConfig.emergencyPhone}
              </a>
            </p>
          </div>

          {/* Right column — pets from the background photo show through here on large screens */}
          <div className="hidden min-h-[320px] lg:block xl:min-h-[380px]" aria-hidden="true" />
        </div>
      </Container>
    </section>
  )
}
