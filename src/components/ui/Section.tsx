import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Container } from './Container'
import {
  PetVectorBackground,
  type PetVectorTone,
  type PetVectorVariant,
} from './PetVectorBackground'
import { SectionLabel } from './SectionLabel'

function sectionToneToPetVectorTone(
  tone: 'default' | 'muted' | 'heritage' | 'clinical' | 'dark' | 'brand',
): PetVectorTone {
  if (tone === 'dark' || tone === 'brand') return 'dark'
  if (tone === 'clinical') return 'clinical'
  if (tone === 'heritage') return 'heritage'
  return 'light'
}

type SectionProps = {
  id?: string
  children: ReactNode
  className?: string
  containerClassName?: string
  tone?: 'default' | 'muted' | 'heritage' | 'clinical' | 'dark' | 'brand'
  wide?: boolean
  bleed?: boolean
  /** Subtle pet / vet vector motifs in the section background */
  decor?: PetVectorVariant
}

const tones = {
  default: 'bg-parchment-50',
  muted: 'bg-parchment-100',
  heritage: 'bg-parchment-100',
  clinical: 'bg-clinical-50',
  dark: 'bg-clinical-950 text-parchment-100',
  brand: 'bg-clinical-950 text-parchment-100',
}

export function Section({
  id,
  children,
  className,
  containerClassName,
  tone = 'default',
  wide = false,
  bleed = false,
  decor,
}: SectionProps) {
  const Wrapper = wide || bleed ? 'div' : Container

  return (
    <section
      id={id}
      className={cn('section-padding relative overflow-hidden', tones[tone], className)}
    >
      {decor && (
        <PetVectorBackground variant={decor} tone={sectionToneToPetVectorTone(tone)} />
      )}
      {bleed ? (
        <div className="relative z-10">{children}</div>
      ) : (
        <Wrapper className={cn('relative z-10', containerClassName)}>{children}</Wrapper>
      )}
    </section>
  )
}

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
  invert?: boolean
}

/** Backward-compatible alias — maps `eyebrow` to SectionLabel `label`. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
  invert = false,
}: SectionHeadingProps) {
  return (
    <SectionLabel
      label={eyebrow ?? ''}
      title={title}
      description={description}
      align={align}
      invert={invert}
      className={className}
    />
  )
}
