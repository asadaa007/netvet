import { Seo } from '@/components/seo/Seo'
import { PageMasthead } from '@/components/ui/PageMasthead'
import { GalleryPanel } from '@/components/sections/gallery/GalleryPanel'
import { getGalleryItems } from '@/data/netvet'
import { breadcrumbSchema, gallerySchema } from '@/lib/structuredData'
import { useI18n } from '@/i18n/useI18n'

export default function Gallery() {
  const { t, path, nt } = useI18n()

  const galleryItems = getGalleryItems().map((item) => ({
    src: item.src,
    caption: nt(item.caption),
  }))

  return (
    <>
      <Seo
        title={t('pages.gallery.seo.title')}
        description={t('pages.gallery.seo.description')}
        jsonLd={[
          breadcrumbSchema([
            { name: t('nav.home'), path: path('home') },
            { name: t('pages.gallery.seo.title'), path: path('gallery') },
          ]),
          gallerySchema({
            name: t('pages.gallery.seo.title'),
            description: t('pages.gallery.seo.description'),
            path: path('gallery'),
            items: galleryItems,
          }),
        ]}
      />
      <PageMasthead
        label={t('pages.gallery.masthead.label')}
        title={t('pages.gallery.masthead.title')}
        description={t('pages.gallery.masthead.description')}
        breadcrumbs={[
          { label: t('nav.home'), href: path('home') },
          { label: t('pages.gallery.masthead.label') },
        ]}
        tone="heritage"
      />
      <GalleryPanel />
    </>
  )
}
