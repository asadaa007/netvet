import type { LucideIcon } from 'lucide-react'

export type Service = {
  slug: string
  title: string
  shortDescription: string
  description: string
  icon: LucideIcon
  features: string[]
  highlight?: boolean
}

export type TeamMember = {
  id: string
  name: string
  role: string
  credentials: string
  bio: string
  specialties: string[]
  image: string
  /** Optional credibility details (additive — safe for existing usage). */
  consultingHours?: string
  phone?: string
  phoneHref?: string
  /** Pull quote for editorial spotlight layouts. */
  quote?: string
  /** Surface on homepage expert spotlight and team preview. */
  featured?: boolean
}

export type Testimonial = {
  id: string
  quote: string
  author: string
  petType: string
  rating: number
}

export type Faq = {
  question: string
  answer: string
}

export type Stat = {
  value: string
  label: string
  icon: LucideIcon
}

export type ProcessStep = {
  step: number
  title: string
  description: string
  icon: LucideIcon
}
