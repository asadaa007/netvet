import { PawPrint, Home, CalendarHeart } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { Container } from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { useI18n } from '@/i18n/useI18n'

export default function NotFound() {
  const { t, path } = useI18n()

  return (
    <>
      <Seo
        title={t('pages.notFound.seo.title')}
        description={t('pages.notFound.seo.description')}
        noIndex
      />
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-20 w-20 items-center justify-center border border-heritage-200 bg-heritage-50 text-heritage-700">
          <PawPrint className="h-10 w-10" aria-hidden="true" />
        </span>
        <p className="mt-8 font-display text-6xl font-semibold text-heritage-900">
          404
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-heritage-900">
          {t('pages.notFound.title')}
        </h1>
        <p className="mt-3 max-w-md text-clinical-600">{t('pages.notFound.body')}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to={path('home')}>
            <Home className="h-5 w-5" aria-hidden="true" />
            {t('common.backToHome')}
          </ButtonLink>
          <ButtonLink to={path('appointment')} variant="outline">
            <CalendarHeart className="h-5 w-5" aria-hidden="true" />
            {t('common.bookAppointment')}
          </ButtonLink>
        </div>
      </Container>
    </>
  )
}
