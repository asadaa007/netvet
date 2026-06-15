import {
  blog,
  t,
  type BlogArticle,
  type ArticleCategory,
  type Locale,
} from '@/data/netvet'

export type ArticleSearchDocument = {
  id: string
  slug: string
  category: ArticleCategory
  publishedAt: string
  tags: string[]
  title: Record<Locale, string>
  excerpt: Record<Locale, string>
  body: Record<Locale, string>
}

export type ArticleSearchResult = {
  article: BlogArticle
  score: number
}

/** Normalized index for client-side or future server-side search. */
export function buildArticleSearchIndex(): ArticleSearchDocument[] {
  return blog.map((article) => ({
    id: article.id,
    slug: article.slug,
    category: article.category,
    publishedAt: article.publishedAt,
    tags: article.tags ?? [],
    title: article.title,
    excerpt: article.excerpt,
    body: article.body,
  }))
}

function scoreMatch(text: string, query: string, weight: number): number {
  const normalized = text.toLowerCase()
  if (!normalized.includes(query)) return 0
  if (normalized === query) return weight * 3
  if (normalized.startsWith(query)) return weight * 2
  return weight
}

/** Search articles by title, excerpt, body, and tags for the active locale. */
export function searchArticles(query: string, locale: Locale): ArticleSearchResult[] {
  const q = query.trim().toLowerCase()
  if (!q) return []

  return blog
    .map((article) => {
      const title = t(article.title, locale)
      const excerpt = t(article.excerpt, locale)
      const body = t(article.body, locale)
      const tagText = (article.tags ?? []).join(' ')

      const score =
        scoreMatch(title, q, 5) +
        scoreMatch(excerpt, q, 3) +
        scoreMatch(body, q, 1) +
        scoreMatch(tagText, q, 2)

      return score > 0 ? { article, score } : null
    })
    .filter((result): result is ArticleSearchResult => result !== null)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      return (
        new Date(b.article.publishedAt).getTime() -
        new Date(a.article.publishedAt).getTime()
      )
    })
}

export function filterArticles(
  articles: BlogArticle[],
  options: { category?: ArticleCategory | null; query?: string; locale: Locale },
): BlogArticle[] {
  let results = articles

  if (options.category) {
    results = results.filter((article) => article.category === options.category)
  }

  if (options.query?.trim()) {
    const searchHits = new Set(
      searchArticles(options.query, options.locale).map(({ article }) => article.id),
    )
    results = results.filter((article) => searchHits.has(article.id))
  }

  return results
}

export function formatArticleDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'hu' ? 'hu-HU' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}
