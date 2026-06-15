import { Link, useParams } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { Section } from '@/components/ui/Section'
import { ArticleDetailPanel } from '@/components/sections/news/ArticleDetailPanel'
import { getArticleBySlug, organization } from '@/data/netvet'
import { articleSchema, breadcrumbSchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

export default function Article() {
  const { slug } = useParams<{ slug: string }>()
  const { t, nt, path, articlePath } = useI18n()

  const article = slug ? getArticleBySlug(slug) : undefined

  if (!article) {
    return (
      <>
        <Seo
          title={t('pages.news.notFound.seo.title')}
          description={t('pages.news.notFound.seo.description')}
        />
        <PageMasthead
          label={t('nav.news')}
          title={t('pages.news.notFound.title')}
          description={t('pages.news.notFound.body')}
          breadcrumbs={[
            { label: t('nav.home'), href: path('home') },
            { label: t('nav.news'), href: path('news') },
          ]}
        />
        <Section tone="default">
          <Link
            to={path('news')}
            className="text-sm font-semibold text-heritage-700 underline-offset-4 hover:underline"
          >
            {t('pages.news.backToNews')}
          </Link>
        </Section>
      </>
    )
  }

  const profilePath = articlePath(article.slug)
  const authorName = article.author ?? organization.brandName

  return (
    <>
      <Seo
        title={nt(article.title)}
        description={nt(article.excerpt)}
        type="article"
        canonicalPath={profilePath}
        jsonLd={[
          breadcrumbSchema([
            { name: t('nav.home'), path: path('home') },
            { name: t('nav.news'), path: path('news') },
            { name: nt(article.title), path: profilePath },
          ]),
          articleSchema({
            title: nt(article.title),
            description: nt(article.excerpt),
            path: profilePath,
            publishedAt: article.publishedAt,
            updatedAt: article.updatedAt,
            authorName,
            image: article.image,
          }),
        ]}
      />
      <PageMasthead
        label={t(`pages.news.categories.${article.category}`)}
        title={nt(article.title)}
        description={nt(article.excerpt)}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('nav.news'), href: path('news') },
          { label: nt(article.title) },
        ]}
        tone="heritage"
      />
      <ArticleDetailPanel article={article} />
    </>
  )
}
