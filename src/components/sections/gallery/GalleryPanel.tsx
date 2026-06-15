import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Section } from '@/components/ui/Section'
import { SectionLabel } from '@/components/ui/SectionLabel'
import {
  galleryCategories,
  getGalleryItems,
} from '@/data/netvet'
import type { GalleryCategory, GalleryItem } from '@/data/netvet/types'
import { useI18n } from '@/i18n/useI18n'
import { GalleryLightbox } from '@/components/sections/gallery/GalleryLightbox'
import { FilterChip } from '@/components/ui/FilterChip'
import { cn } from '@/lib/utils'

type FilterValue = 'all' | GalleryCategory

function aspectForCategory(category: GalleryCategory): string {
  if (category === 'team') return 'aspect-[3/4]'
  if (category === 'historical') return 'aspect-[4/3]'
  return 'aspect-[4/3]'
}

export function GalleryPanel() {
  const { t, nt, path } = useI18n()
  const [filter, setFilter] = useState<FilterValue>('all')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const allItems = getGalleryItems()

  const filteredItems = useMemo(() => {
    if (filter === 'all') return allItems
    return allItems.filter((item) => item.category === filter)
  }, [allItems, filter])

  const openLightbox = (item: GalleryItem) => {
    const index = filteredItems.findIndex((entry) => entry.id === item.id)
    if (index >= 0) setLightboxIndex(index)
  }

  const filters: { value: FilterValue; label: string }[] = [
    { value: 'all', label: t('pages.gallery.filter.all') },
    ...galleryCategories.map((category) => ({
      value: category,
      label: t(`pages.gallery.categories.${category}`),
    })),
  ]

  return (
    <Section tone="heritage">
      <SectionLabel
        label={t('pages.gallery.catalog.label')}
        title={t('pages.gallery.catalog.title')}
        description={t('pages.gallery.catalog.description')}
      />

      <div
        className="ds-section-body flex flex-wrap gap-2"
        role="tablist"
        aria-label={t('pages.gallery.filter.label')}
      >
        {filters.map(({ value, label }) => {
          const active = filter === value
          return (
            <FilterChip
              key={value}
              role="tab"
              aria-selected={active}
              active={active}
              onClick={() => {
                setFilter(value)
                setLightboxIndex(null)
              }}
            >
              {label}
            </FilterChip>
          )
        })}
      </div>

      {filteredItems.length === 0 ? (
        <p className="ds-section-body text-sm text-clinical-600">{t('pages.gallery.empty')}</p>
      ) : (
        <ul className="ds-section-body grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => openLightbox(item)}
                className="group block w-full text-left"
                aria-label={nt(item.alt)}
              >
                <div
                  className={cn(
                    'relative overflow-hidden border border-parchment-200 bg-parchment-100',
                    aspectForCategory(item.category),
                  )}
                >
                  <img
                    src={item.src}
                    alt={nt(item.alt)}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-heritage-950/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <p className="absolute bottom-0 left-0 right-0 p-3 text-sm text-parchment-50 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    {nt(item.caption)}
                  </p>
                </div>
                <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-wider text-clinical-400">
                  {t(`pages.gallery.categories.${item.category}`)}
                </p>
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="ds-section-body flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <Link to={path('locations')} className="ds-link-cta">
          {t('pages.gallery.viewLocations')}
        </Link>
        <Link to={path('facilities')} className="ds-link-cta">
          {t('pages.gallery.viewFacilities')}
        </Link>
        <Link to={path('equipment')} className="ds-link-cta">
          {t('pages.gallery.viewEquipment')}
        </Link>
        <Link to={path('team')} className="ds-link-cta">
          {t('pages.gallery.viewTeam')}
        </Link>
      </div>

      {lightboxIndex !== null && (
        <GalleryLightbox
          items={filteredItems}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </Section>
  )
}
