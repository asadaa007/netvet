import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { Section } from '@/components/ui/Section'
import {
  ArticleCard,
  ArticleCategoryNav,
} from '@/components/sections/news/ArticleCard'
import { getArticlesByDate } from '@/data/netvet'
import type { ArticleCategory } from '@/data/netvet/types'
import { filterArticles } from '@/lib/articleSearch'
import { breadcrumbSchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

export default function News() {
  const { t, path, locale } = useI18n()
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') ?? '')

  const activeCategory = (searchParams.get('category') as ArticleCategory | null) || null

  const articles = useMemo(
    () =>
      filterArticles(getArticlesByDate(), {
        category: activeCategory,
        query: searchParams.get('q') ?? undefined,
        locale,
      }),
    [activeCategory, searchParams, locale],
  )

  const handleCategoryChange = (category: ArticleCategory | null) => {
    const next = new URLSearchParams(searchParams)
    if (category) next.set('category', category)
    else next.delete('category')
    setSearchParams(next, { replace: true })
  }

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = new URLSearchParams(searchParams)
    if (query.trim()) next.set('q', query.trim())
    else next.delete('q')
    setSearchParams(next, { replace: true })
  }

  return (
    <>
      <Seo
        title={t('pages.news.seo.title')}
        description={t('pages.news.seo.description')}
        jsonLd={breadcrumbSchema([
          { name: t('nav.home'), path: path('home') },
          { name: t('nav.news'), path: path('news') },
        ])}
      />
      <PageMasthead
        label={t('pages.news.masthead.label')}
        title={t('pages.news.masthead.title')}
        description={t('pages.news.masthead.description')}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('nav.news') },
        ]}
        tone="clinical"
      />

      <Section tone="default">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <ArticleCategoryNav
            activeCategory={activeCategory}
            onSelect={handleCategoryChange}
          />
          <form onSubmit={handleSearch} className="w-full max-w-md">
            <label htmlFor="news-search" className="sr-only">
              {t('pages.news.search.label')}
            </label>
            <div className="flex gap-2">
              <input
                id="news-search"
                type="search"
                name="q"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('pages.news.search.placeholder')}
                className="w-full border border-parchment-200 bg-white px-4 py-2.5 text-sm text-clinical-700 focus:border-heritage-400 focus:outline-none focus:ring-2 focus:ring-heritage-600/20"
              />
              <button
                type="submit"
                className="border border-heritage-600 bg-heritage-600 px-4 py-2.5 text-sm font-semibold text-parchment-50 hover:bg-heritage-700"
              >
                {t('pages.news.search.submit')}
              </button>
            </div>
          </form>
        </div>

        {articles.length > 0 ? (
          <div className="mt-12 space-y-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <p className="mt-12 border border-parchment-200 bg-parchment-50 p-8 text-center text-clinical-600">
            {t('pages.news.empty')}
          </p>
        )}
      </Section>
    </>
  )
}
