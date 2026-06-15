import { Award, MapPin, ScanLine, Phone } from 'lucide-react'
import { Mail, Paperclip, Stethoscope } from 'lucide-react'
import type { Stat, ProcessStep } from '@/types'

export const stats: Stat[] = [
  { value: '45+', label: 'Years caring for animals', icon: Award },
  { value: '3', label: 'Clinics in Debrecen', icon: MapPin },
  { value: 'CT', label: 'On-site imaging & diagnostics', icon: ScanLine },
  { value: '24/7', label: 'On-call emergency line', icon: Phone },
]

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Request your appointment',
    description:
      'Book by email or through our form — phone availability is limited. Specialty visits at the Lehel street clinic require an appointment.',
    icon: Mail,
  },
  {
    step: 2,
    title: 'Share your pet’s history',
    description:
      'Email your pet’s medical history, previous results, photos, or imaging so we can prepare and schedule the right appointment.',
    icon: Paperclip,
  },
  {
    step: 3,
    title: 'Meet your veterinarian',
    description:
      'Visit the right clinic for your pet’s needs and receive personalized care from our experienced team, with on-site diagnostics when needed.',
    icon: Stethoscope,
  },
]
