import {
  Syringe,
  ScanLine,
  Bone,
  Eye,
  Smile,
  Stethoscope,
  Scissors,
  HeartPulse,
  Bath,
  ShoppingBag,
  type LucideIcon,
} from 'lucide-react'
import type { ServiceCategory } from '@/data/netvet'

const iconsByCategory: Record<ServiceCategory, LucideIcon> = {
  general: Stethoscope,
  surgery: Scissors,
  diagnostics: ScanLine,
  oncology: HeartPulse,
  orthopedics: Bone,
  ophthalmology: Eye,
  dentistry: Smile,
  grooming: Bath,
  retail: ShoppingBag,
}

/** Legacy ServiceCard icon lookup keyed by netvet service category. */
export function iconForServiceCategory(category: ServiceCategory): LucideIcon {
  return iconsByCategory[category] ?? Syringe
}
