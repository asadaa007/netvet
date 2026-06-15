import { useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { GalleryItem } from '@/data/netvet/types'
import {
  getClinicById,
  getDoctorById,
  getDoctorRole,
  getEquipmentById,
  getFacilityById,
  getServiceById,
} from '@/data/netvet'
import { useI18n } from '@/i18n/useI18n'

type GalleryLightboxProps = {
  items: GalleryItem[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export function GalleryLightbox({ items, index, onClose, onNavigate }: GalleryLightboxProps) {
  const { t, nt, path, doctorPath, servicePath, equipmentPath, facilityPath, locale } =
    useI18n()

  const item = items[index]
  const hasPrev = index > 0
  const hasNext = index < items.length - 1

  const goPrev = useCallback(() => {
    if (hasPrev) onNavigate(index - 1)
  }, [hasPrev, index, onNavigate])

  const goNext = useCallback(() => {
    if (hasNext) onNavigate(index + 1)
  }, [hasNext, index, onNavigate])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') goPrev()
      if (event.key === 'ArrowRight') goNext()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose, goPrev, goNext])

  if (!item) return null

  const clinic = item.clinicId ? getClinicById(item.clinicId) : undefined
  const facility = item.facilityId ? getFacilityById(item.facilityId) : undefined
  const equipment = item.equipmentId ? getEquipmentById(item.equipmentId) : undefined
  const doctor = item.doctorId ? getDoctorById(item.doctorId) : undefined
  const services = (item.serviceIds ?? [])
    .map((id) => getServiceById(id))
    .filter((service): service is NonNullable<typeof service> => Boolean(service))

  const relatedSections: { title: string; links: { href: string; label: string }[] }[] = []

  if (clinic) {
    relatedSections.push({
      title: t('pages.gallery.related.clinics'),
      links: [
        {
          href: `${path('locations')}#${clinic.id}`,
          label: clinic.address.street,
        },
      ],
    })
  }

  if (facility) {
    relatedSections.push({
      title: t('pages.gallery.related.facilities'),
      links: [{ href: facilityPath(facility.slug), label: nt(facility.name) }],
    })
  }

  if (equipment) {
    relatedSections.push({
      title: t('pages.gallery.related.equipment'),
      links: [{ href: equipmentPath(equipment.slug), label: nt(equipment.name) }],
    })
  }

  if (doctor) {
    relatedSections.push({
      title: t('pages.gallery.related.doctors'),
      links: [
        {
          href: doctorPath(doctor.slug),
          label: `${doctor.name} — ${getDoctorRole(doctor, locale)}`,
        },
      ],
    })
  }

  if (services.length > 0) {
    relatedSections.push({
      title: t('pages.gallery.related.services'),
      links: services.map((service) => ({
        href: servicePath(service.slug),
        label: nt(service.name),
      })),
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-heritage-950/95 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={nt(item.alt)}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 rounded-full border border-parchment-200/20 p-2 text-parchment-100 transition hover:bg-parchment-100/10"
        aria-label={t('pages.gallery.lightbox.close')}
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {hasPrev && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            goPrev()
          }}
          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-parchment-200/20 p-2 text-parchment-100 transition hover:bg-parchment-100/10 sm:left-4"
          aria-label={t('pages.gallery.lightbox.previous')}
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
      )}

      {hasNext && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            goNext()
          }}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-parchment-200/20 p-2 text-parchment-100 transition hover:bg-parchment-100/10 sm:right-4"
          aria-label={t('pages.gallery.lightbox.next')}
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>
      )}

      <div
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-y-auto lg:flex-row lg:overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <figure className="relative shrink-0 bg-black lg:w-2/3">
          <img
            src={item.src}
            alt={nt(item.alt)}
            className="max-h-[60vh] w-full object-contain lg:max-h-[90vh]"
          />
          <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-4 py-3">
            <p className="text-sm text-parchment-100">{nt(item.caption)}</p>
            <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-wider text-parchment-300">
              {t(`pages.gallery.categories.${item.category}`)} · {index + 1}/{items.length}
            </p>
          </figcaption>
        </figure>

        {relatedSections.length > 0 && (
          <aside className="border-t border-parchment-200/10 bg-heritage-900 p-6 lg:w-1/3 lg:border-l lg:border-t-0 lg:overflow-y-auto">
            <h2 className="font-mono text-[0.65rem] uppercase tracking-wider text-parchment-300">
              {t('pages.gallery.related.title')}
            </h2>
            <div className="mt-4 space-y-5">
              {relatedSections.map((section) => (
                <div key={section.title}>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-parchment-400">
                    {section.title}
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          to={link.href}
                          className="text-sm text-parchment-100 underline-offset-4 hover:underline"
                          onClick={onClose}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
