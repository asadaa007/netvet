import { Link } from 'react-router-dom'
import type { BlogArticle, ArticleCategory } from '@/data/netvet/types'
import { formatArticleDate } from '@/lib/articleSearch'
import { FilterChip } from '@/components/ui/FilterChip'
import { useI18n } from '@/i18n/useI18n'

type ArticleCardProps = {
  article: BlogArticle
}

export function ArticleCard({ article }: ArticleCardProps) {
  const { t, nt, articlePath, locale } = useI18n()

  return (
    <article className="ds-panel p-6 transition-colors hover:border-heritage-300 sm:p-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
        <span>{t(`pages.news.categories.${article.category}`)}</span>
        <span aria-hidden="true">·</span>
        <time dateTime={article.publishedAt}>
          {formatArticleDate(article.publishedAt, locale)}
        </time>
      </div>
      <h2 className="mt-3 text-xl font-semibold text-heritage-900 sm:text-2xl">
        <Link
          to={articlePath(article.slug)}
          className="hover:text-heritage-700"
        >
          {nt(article.title)}
        </Link>
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-clinical-600 sm:text-base">
        {nt(article.excerpt)}
      </p>
      <Link
        to={articlePath(article.slug)}
        className="mt-5 inline-flex ds-link-cta"
      >
        {t('pages.news.readArticle')}
      </Link>
    </article>
  )
}

type ArticleCategoryNavProps = {
  activeCategory: ArticleCategory | null
  onSelect: (category: ArticleCategory | null) => void
}

export function ArticleCategoryNav({ activeCategory, onSelect }: ArticleCategoryNavProps) {
  const { t } = useI18n()
  const categories: ArticleCategory[] = ['campaign', 'announcement', 'education', 'news']

  return (
    <nav aria-label={t('pages.news.filters.categories')} className="flex flex-wrap gap-2">
      <FilterChip active={activeCategory === null} onClick={() => onSelect(null)}>
        {t('pages.news.filters.all')}
      </FilterChip>
      {categories.map((category) => (
        <FilterChip
          key={category}
          active={activeCategory === category}
          onClick={() => onSelect(category)}
        >
          {t(`pages.news.categories.${category}`)}
        </FilterChip>
      ))}
    </nav>
  )
}
