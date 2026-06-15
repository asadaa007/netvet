import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Rating } from '@/components/ui/Rating'
import { cn } from '@/lib/utils'
import { testimonials } from '@/data/testimonials'

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
  })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  )

  useEffect(() => {
    if (!emblaApi) return
    const sync = () => {
      setScrollSnaps(emblaApi.scrollSnapList())
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }
    sync()
    emblaApi.on('select', sync)
    emblaApi.on('reInit', sync)
    return () => {
      emblaApi.off('select', sync)
      emblaApi.off('reInit', sync)
    }
  }, [emblaApi])

  return (
    <Section tone="muted">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          align="left"
          eyebrow="Loved by pet parents"
          title="Trusted by thousands of families"
          description="Real stories from the people and pets who make our community special."
          className="max-w-xl"
        />
        <div className="flex gap-2">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 transition-colors hover:border-brand-300 hover:text-brand-600"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 transition-colors hover:border-brand-300 hover:text-brand-600"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-12 overflow-hidden" ref={emblaRef}>
        <ul className="-ml-6 flex">
          {testimonials.map((testimonial) => (
            <li
              key={testimonial.id}
              className="min-w-0 shrink-0 grow-0 basis-full pl-6 sm:basis-1/2 lg:basis-1/3"
            >
              <figure className="flex h-full flex-col rounded-3xl border border-ink-100 bg-white p-7 shadow-card">
                <Quote
                  className="h-8 w-8 text-brand-200"
                  aria-hidden="true"
                />
                <Rating value={testimonial.rating} className="mt-4" />
                <blockquote className="mt-4 flex-1 text-ink-700">
                  <p className="leading-relaxed">“{testimonial.quote}”</p>
                </blockquote>
                <figcaption className="mt-6 border-t border-ink-100 pt-4">
                  <p className="font-bold text-ink-950">{testimonial.author}</p>
                  <p className="text-sm text-ink-500">{testimonial.petType}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => scrollTo(index)}
            aria-label={`Go to testimonial group ${index + 1}`}
            aria-current={index === selectedIndex}
            className={cn(
              'h-2 rounded-full transition-all',
              index === selectedIndex
                ? 'w-6 bg-brand-600'
                : 'w-2 bg-ink-300 hover:bg-ink-400',
            )}
          />
        ))}
      </div>
    </Section>
  )
}
