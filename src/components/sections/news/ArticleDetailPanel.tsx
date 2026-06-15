import { Link } from 'react-router-dom'
import type { BlogArticle } from '@/data/netvet/types'
import {
  getArticleClinics,
  getArticleDoctors,
  getArticleServices,
  getDoctorRole,
  getRelatedArticles,
  organization,
} from '@/data/netvet'
import { ButtonLink } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { formatArticleDate } from '@/lib/articleSearch'
import { useI18n } from '@/i18n/useI18n'

type ArticleDetailPanelProps = {
  article: BlogArticle
}

export function ArticleDetailPanel({ article }: ArticleDetailPanelProps) {
  const { t, nt, path, doctorPath, articlePath, servicePath, locale } = useI18n()

  const relatedArticles = getRelatedArticles(article)
  const relatedDoctors = getArticleDoctors(article).filter(
    (doctor) => doctor.id !== article.authorDoctorId,
  )
  const authorDoctor = article.authorDoctorId
    ? getArticleDoctors(article).find((doctor) => doctor.id === article.authorDoctorId)
    : undefined
  const authorName = authorDoctor?.name ?? article.author ?? organization.brandName

  const relatedServices = getArticleServices(article)
  const relatedClinics = getArticleClinics(article)

  return (
    <Section tone="default">
      <article className="mx-auto max-w-3xl">
        <header className="border-b border-parchment-200 pb-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
            <time dateTime={article.publishedAt}>
              {formatArticleDate(article.publishedAt, locale)}
            </time>
            {article.updatedAt && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {t('pages.news.updated')}: {formatArticleDate(article.updatedAt, locale)}
                </span>
              </>
            )}
          </div>

          <p className="mt-6 text-sm text-clinical-500">
            {t('pages.news.byAuthor')}{' '}
            {authorDoctor ? (
              <Link
                to={doctorPath(authorDoctor.slug)}
                className="font-semibold text-heritage-700 hover:text-heritage-800"
              >
                {authorName}
              </Link>
            ) : (
              <span className="font-semibold text-heritage-800">{authorName}</span>
            )}
            {article.source && (
              <>
                {' '}
                · {t('pages.news.source')}: {article.source}
              </>
            )}
          </p>
        </header>

        <div className="prose prose-neutral mt-8 max-w-none text-base leading-relaxed text-clinical-700">
          {nt(article.body)
            .split('\n')
            .filter(Boolean)
            .map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="mt-4 first:mt-0">
                {paragraph}
              </p>
            ))}
        </div>

        {article.tags && article.tags.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-2" aria-label={t('pages.news.tags')}>
            {article.tags.map((tag) => (
              <li
                key={tag}
                className="border border-parchment-200 bg-parchment-100 px-2.5 py-1 font-mono text-xs uppercase tracking-wider text-clinical-500"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        {article.cta && (
          <div className="mt-8">
            <a
              href={article.cta.href}
              className="inline-flex text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
            >
              {nt(article.cta.label)}
            </a>
          </div>
        )}
      </article>

      <aside className="mx-auto mt-16 max-w-3xl space-y-12 border-t border-parchment-200 pt-12">
        {relatedArticles.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.news.related.articles')}
            </h2>
            <ul className="mt-4 divide-y divide-parchment-200 border border-parchment-200 bg-white">
              {relatedArticles.map((related) => (
                <li key={related.id} className="px-4 py-3">
                  <Link
                    to={articlePath(related.slug)}
                    className="font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {nt(related.title)}
                  </Link>
                  <p className="mt-1 text-sm text-clinical-600">{nt(related.excerpt)}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {relatedDoctors.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.news.related.doctors')}
            </h2>
            <ul className="mt-4 space-y-3">
              {relatedDoctors.map((doctor) => (
                <li key={doctor.id}>
                  <Link
                    to={doctorPath(doctor.slug)}
                    className="font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {doctor.name}
                  </Link>
                  <p className="text-sm text-clinical-600">
                    {getDoctorRole(doctor, locale)}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {relatedServices.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.news.related.services')}
            </h2>
            <ul className="mt-4 space-y-3">
              {relatedServices.map((service) => (
                <li key={service.id}>
                  <Link
                    to={servicePath(service.slug)}
                    className="font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {nt(service.name)}
                  </Link>
                  <p className="text-sm text-clinical-600">{nt(service.summary)}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {relatedClinics.length > 0 && (
          <section>
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
              {t('pages.news.related.clinics')}
            </h2>
            <ul className="mt-4 space-y-3">
              {relatedClinics.map((clinic) => (
                <li key={clinic.id}>
                  <Link
                    to={`${path('locations')}#${clinic.id}`}
                    className="font-semibold text-heritage-900 hover:text-heritage-700"
                  >
                    {clinic.address.street}
                  </Link>
                  <p className="text-sm text-clinical-600">{nt(clinic.role)}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink to={path('appointment')} size="lg">
            {t('common.requestAppointment')}
          </ButtonLink>
          <Link
            to={path('news')}
            className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
          >
            {t('pages.news.backToNews')}
          </Link>
        </div>
      </aside>
    </Section>
  )
}
