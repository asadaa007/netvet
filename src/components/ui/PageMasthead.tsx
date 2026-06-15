import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Container } from './Container'
import { useI18n } from '@/i18n/useI18n'

type Crumb = { label: string; href?: string }

type PageMastheadProps = {
  label: string
  title: string
  description?: string
  breadcrumbs?: Crumb[]
  children?: ReactNode
  tone?: 'default' | 'heritage' | 'clinical'
}

const toneBg = {
  default: 'bg-parchment-50',
  heritage: 'bg-parchment-100',
  clinical: 'bg-clinical-50',
}

/** Inner-page masthead — typographic, no template grid/blur. */
export function PageMasthead({
  label,
  title,
  description,
  breadcrumbs,
  children,
  tone = 'default',
}: PageMastheadProps) {
  const { t } = useI18n()

  return (
    <header className={cn('hairline-b', toneBg[tone])}>
      <Container className="py-12 sm:py-16 lg:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label={t('common.breadcrumb')} className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-clinical-400">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {crumb.href ? (
                    <Link
                      to={crumb.href}
                      className="transition-colors hover:text-heritage-600"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-clinical-600">{crumb.label}</span>
                  )}
                  {i < breadcrumbs.length - 1 && (
                    <span aria-hidden="true">/</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-heritage-600">
          {label}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] text-heritage-900 sm:text-5xl lg:text-[3.25rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-clinical-600">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
        <div className="mt-10 h-px w-16 bg-heritage-600" aria-hidden="true" />
      </Container>
    </header>
  )
}
