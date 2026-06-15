import type { ComponentType } from 'react'
import { cn } from '@/lib/utils'

export type PetVectorVariant =
  | 'hero'
  | 'timeline'
  | 'clinics'
  | 'imaging-ct'
  | 'imaging-equipment'
  | 'imaging-facilities'
  | 'founder'
  | 'specialists'
  | 'services'
  | 'faq'

export type PetVectorTone = 'light' | 'clinical' | 'dark' | 'heritage'

type PetVectorBackgroundProps = {
  variant: PetVectorVariant
  tone?: PetVectorTone
  className?: string
}

const toneClass: Record<PetVectorTone, string> = {
  light: 'text-heritage-600',
  clinical: 'text-clinical-500',
  dark: 'text-white',
  heritage: 'text-heritage-700',
}

function PawPrint({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="32" cy="44" rx="11" ry="9" />
      <circle cx="18" cy="28" r="6" />
      <circle cx="32" cy="22" r="6" />
      <circle cx="46" cy="28" r="6" />
      <circle cx="52" cy="40" r="5" />
      <circle cx="12" cy="40" r="5" />
    </svg>
  )
}

function DogProfile({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M28 58c-8-2-14-10-14-20 0-14 12-26 28-26s28 12 28 26c0 10-6 18-14 20" />
      <path d="M22 38c-6-8-4-18 2-24M98 38c6-8 4-18-2-24" />
      <ellipse cx="44" cy="42" rx="4" ry="5" fill="currentColor" stroke="none" />
      <ellipse cx="76" cy="42" rx="4" ry="5" fill="currentColor" stroke="none" />
      <path d="M52 54c4 4 12 4 16 0" />
      <circle cx="60" cy="50" r="3" fill="currentColor" stroke="none" />
      <path d="M38 62c-4 8-2 18 6 24M82 62c4 8 2 18-6 24" />
    </svg>
  )
}

function CatSitting({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 110"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M30 28 24 8M70 28l6-20" />
      <path d="M50 88c-18 0-32-12-32-28 0-16 14-28 32-28s32 12 32 28c0 16-14 28-32 28Z" />
      <ellipse cx="38" cy="52" rx="3" ry="4" fill="currentColor" stroke="none" />
      <ellipse cx="62" cy="52" rx="3" ry="4" fill="currentColor" stroke="none" />
      <path d="M44 62c3 2 9 2 12 0" />
      <path d="M50 88v14M38 102h24" />
      <path d="M34 74c-6 4-10 10-10 16M66 74c6 4 10 10 10 16" />
    </svg>
  )
}

function Stethoscope({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M24 20c0 20 8 36 20 44" />
      <path d="M96 20c0 20-8 36-20 44" />
      <path d="M44 64h32" />
      <path d="M60 64v12" />
      <circle cx="60" cy="84" r="10" />
      <circle cx="60" cy="84" r="4" fill="currentColor" stroke="none" />
    </svg>
  )
}

function HeartPaw({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M40 68c-18-12-28-22-28-34 0-10 8-16 16-16 6 0 10 3 12 7 2-4 6-7 12-7 8 0 16 6 16 16 0 12-10 22-28 34Z" />
      <ellipse cx="40" cy="38" rx="5" ry="4" opacity="0.5" />
      <circle cx="30" cy="32" r="3" opacity="0.5" />
      <circle cx="50" cy="32" r="3" opacity="0.5" />
    </svg>
  )
}

function Bone({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 20a12 12 0 1 1 0-0.01" />
      <path d="M82 20a12 12 0 1 1 0-0.01" />
      <path d="M30 20h40" strokeWidth="3" />
      <circle cx="18" cy="20" r="10" />
      <circle cx="82" cy="20" r="10" />
    </svg>
  )
}

function MedicalCross({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <rect x="26" y="8" width="12" height="48" rx="2" />
      <rect x="8" y="26" width="48" height="12" rx="2" />
    </svg>
  )
}

function ScanRings({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="52" />
      <circle cx="60" cy="60" r="38" opacity="0.7" />
      <circle cx="60" cy="60" r="24" opacity="0.5" />
      <path d="M60 8v16M60 96v16M8 60h16M96 60h16" />
      <ellipse cx="60" cy="60" rx="14" ry="10" fill="currentColor" opacity="0.15" stroke="none" />
    </svg>
  )
}

function BirdSilhouette({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 60"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 36c12-8 20-20 28-28 4-4 10-6 16-4 2 8-2 16-8 22-6 6-14 10-22 12-4 1-10 0-14-2Z" />
      <circle cx="52" cy="14" r="2" opacity="0.6" />
    </svg>
  )
}

function Syringe({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="18" y="6" width="20" height="28" rx="3" />
      <path d="M28 34v52" strokeWidth="2.5" />
      <path d="M20 86h16" />
      <path d="M22 94v18" />
      <path d="M34 94v18" />
      <path d="M24 14h8" opacity="0.5" />
      <path d="M24 20h8" opacity="0.5" />
    </svg>
  )
}

function HospitalBuilding({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 110"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M50 12v16M42 20h16" strokeWidth="2.5" />
      <path d="M18 98V42l32-22 32 22v56" />
      <path d="M8 98h84" />
      <rect x="30" y="56" width="14" height="14" rx="1" />
      <rect x="56" y="56" width="14" height="14" rx="1" />
      <path d="M44 76h12v22" />
    </svg>
  )
}

function ClipboardMedical({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M24 12h32a6 6 0 0 1 6 6v72a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V18a6 6 0 0 1 6-6Z" />
      <path d="M32 12v-4a8 8 0 0 1 16 0v4" />
      <path d="M40 44v16M32 52h16" strokeWidth="2.5" />
      <path d="M28 68h24" opacity="0.6" />
      <path d="M28 78h18" opacity="0.4" />
    </svg>
  )
}

function PetCarrier({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 90"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="12" y="28" width="86" height="52" rx="8" />
      <path d="M28 28V18a8 8 0 0 1 8-8h38a8 8 0 0 1 8 8v10" />
      <circle cx="40" cy="54" r="3" fill="currentColor" stroke="none" />
      <circle cx="70" cy="54" r="3" fill="currentColor" stroke="none" />
      <path d="M46 64c4 3 14 3 18 0" />
      <path d="M20 40h-6M96 40h6" />
    </svg>
  )
}

function Thermometer({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 110"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M24 8v62" />
      <circle cx="24" cy="82" r="14" />
      <circle cx="24" cy="82" r="6" fill="currentColor" stroke="none" />
      <path d="M24 28v40" strokeWidth="4" opacity="0.35" />
    </svg>
  )
}

const layouts: Record<
  PetVectorVariant,
  { element: ComponentType<{ className?: string }>; className: string }[]
> = {
  hero: [
    { element: Stethoscope, className: 'absolute -right-10 top-20 h-40 w-48 opacity-[0.08] rotate-6' },
    { element: HospitalBuilding, className: 'absolute right-[8%] top-32 h-36 w-36 opacity-[0.06] hidden sm:block' },
    { element: DogProfile, className: 'absolute -right-4 bottom-10 h-36 w-44 opacity-[0.07] hidden md:block' },
    { element: PawPrint, className: 'absolute right-[22%] bottom-24 h-16 w-16 opacity-[0.06] rotate-12' },
    { element: MedicalCross, className: 'absolute right-[14%] top-12 h-14 w-14 opacity-[0.05]' },
    { element: PawPrint, className: 'absolute left-4 top-24 h-12 w-12 opacity-[0.04] -rotate-12' },
  ],
  timeline: [
    { element: Stethoscope, className: 'absolute -right-8 top-16 h-36 w-44 opacity-[0.07] -rotate-3' },
    { element: PawPrint, className: 'absolute right-[6%] top-28 h-20 w-20 opacity-[0.08] rotate-[18deg]' },
    { element: PawPrint, className: 'absolute right-[18%] top-44 h-16 w-16 opacity-[0.06] rotate-6' },
    { element: CatSitting, className: 'absolute -right-6 bottom-8 h-32 w-32 opacity-[0.06] hidden lg:block' },
    { element: Syringe, className: 'absolute right-[28%] bottom-20 h-28 w-14 opacity-[0.05] hidden md:block' },
    { element: HospitalBuilding, className: 'absolute right-[12%] bottom-4 h-28 w-28 opacity-[0.05] hidden sm:block' },
    { element: PawPrint, className: 'absolute left-[6%] top-28 h-14 w-14 opacity-[0.04] -rotate-12' },
  ],
  clinics: [
    { element: HospitalBuilding, className: 'absolute -right-10 top-12 h-44 w-44 opacity-[0.07]' },
    { element: DogProfile, className: 'absolute right-[4%] bottom-20 h-40 w-48 opacity-[0.06] rotate-3' },
    { element: CatSitting, className: 'absolute right-[20%] top-24 h-32 w-32 opacity-[0.06] rotate-6' },
    { element: Stethoscope, className: 'absolute right-[32%] bottom-8 h-28 w-36 opacity-[0.05] hidden lg:block' },
    { element: PawPrint, className: 'absolute right-[10%] top-8 h-16 w-16 opacity-[0.07]' },
    { element: MedicalCross, className: 'absolute right-[38%] top-16 h-12 w-12 opacity-[0.05] hidden md:block' },
    { element: PawPrint, className: 'absolute left-6 top-1/3 h-12 w-12 opacity-[0.04]' },
  ],
  'imaging-ct': [
    { element: ScanRings, className: 'absolute -right-14 top-4 h-52 w-52 opacity-[0.09]' },
    { element: Stethoscope, className: 'absolute right-[10%] bottom-16 h-32 w-40 opacity-[0.06]' },
    { element: HospitalBuilding, className: 'absolute right-[24%] top-20 h-32 w-32 opacity-[0.05] hidden md:block' },
    { element: PawPrint, className: 'absolute right-[6%] bottom-32 h-16 w-16 opacity-[0.06] rotate-[-20deg]' },
    { element: MedicalCross, className: 'absolute right-[36%] bottom-8 h-14 w-14 opacity-[0.05]' },
    { element: PawPrint, className: 'absolute left-6 bottom-20 h-14 w-14 opacity-[0.04]' },
  ],
  'imaging-equipment': [
    { element: Stethoscope, className: 'absolute -right-8 top-1/4 h-40 w-48 opacity-[0.08]' },
    { element: Syringe, className: 'absolute right-[14%] top-16 h-32 w-16 opacity-[0.06]' },
    { element: Thermometer, className: 'absolute right-[6%] bottom-12 h-36 w-16 opacity-[0.06] hidden sm:block' },
    { element: MedicalCross, className: 'absolute right-[28%] bottom-20 h-16 w-16 opacity-[0.06]' },
    { element: ClipboardMedical, className: 'absolute right-[34%] top-8 h-28 w-24 opacity-[0.05] hidden lg:block' },
    { element: HeartPaw, className: 'absolute left-4 bottom-16 h-16 w-16 opacity-[0.04]' },
  ],
  'imaging-facilities': [
    { element: HospitalBuilding, className: 'absolute -right-8 top-10 h-40 w-40 opacity-[0.07]' },
    { element: DogProfile, className: 'absolute -right-6 bottom-12 h-36 w-44 opacity-[0.06] hidden sm:block' },
    { element: PetCarrier, className: 'absolute right-[16%] top-20 h-24 w-32 opacity-[0.06]' },
    { element: PawPrint, className: 'absolute right-[8%] bottom-28 h-16 w-16 opacity-[0.07] rotate-12' },
    { element: Stethoscope, className: 'absolute right-[30%] bottom-6 h-24 w-32 opacity-[0.05] hidden md:block' },
    { element: CatSitting, className: 'absolute left-4 bottom-10 h-20 w-20 opacity-[0.04]' },
  ],
  founder: [
    { element: Stethoscope, className: 'absolute -right-10 top-12 h-40 w-48 opacity-[0.08] -rotate-6' },
    { element: HeartPaw, className: 'absolute right-[6%] top-28 h-28 w-28 opacity-[0.07]' },
    { element: HospitalBuilding, className: 'absolute right-[18%] bottom-10 h-32 w-32 opacity-[0.06] hidden sm:block' },
    { element: PawPrint, className: 'absolute right-[32%] bottom-24 h-16 w-16 opacity-[0.06] rotate-[-15deg]' },
    { element: ClipboardMedical, className: 'absolute right-[10%] bottom-4 h-24 w-20 opacity-[0.05] hidden lg:block' },
    { element: PawPrint, className: 'absolute left-6 top-20 h-12 w-12 opacity-[0.04]' },
  ],
  specialists: [
    { element: Stethoscope, className: 'absolute -right-10 top-16 h-44 w-52 opacity-[0.08]' },
    { element: Syringe, className: 'absolute right-[8%] bottom-20 h-32 w-16 opacity-[0.06]' },
    { element: ClipboardMedical, className: 'absolute right-[22%] top-12 h-28 w-24 opacity-[0.06] hidden md:block' },
    { element: MedicalCross, className: 'absolute right-[14%] top-1/2 h-16 w-16 opacity-[0.05]' },
    { element: DogProfile, className: 'absolute right-[4%] bottom-6 h-32 w-40 opacity-[0.05] hidden lg:block' },
    { element: PawPrint, className: 'absolute right-[34%] bottom-32 h-14 w-14 opacity-[0.06] rotate-45' },
    { element: PawPrint, className: 'absolute left-8 top-32 h-12 w-12 opacity-[0.04]' },
  ],
  services: [
    { element: HospitalBuilding, className: 'absolute -right-8 top-12 h-40 w-40 opacity-[0.07]' },
    { element: MedicalCross, className: 'absolute right-[8%] top-28 h-24 w-24 opacity-[0.07]' },
    { element: Stethoscope, className: 'absolute right-[20%] bottom-16 h-32 w-40 opacity-[0.06]' },
    { element: Syringe, className: 'absolute right-[6%] bottom-32 h-28 w-14 opacity-[0.05] hidden sm:block' },
    { element: PawPrint, className: 'absolute right-[30%] top-8 h-16 w-16 opacity-[0.06] rotate-12' },
    { element: PetCarrier, className: 'absolute right-[36%] bottom-6 h-20 w-28 opacity-[0.05] hidden lg:block' },
    { element: BirdSilhouette, className: 'absolute right-[42%] top-20 h-14 w-20 opacity-[0.05] hidden xl:block' },
    { element: Bone, className: 'absolute left-6 top-1/3 h-8 w-24 opacity-[0.04] rotate-[-8deg]' },
  ],
  faq: [
    { element: Stethoscope, className: 'absolute -right-10 top-8 h-44 w-52 opacity-[0.08] rotate-3' },
    { element: HospitalBuilding, className: 'absolute right-[4%] top-24 h-40 w-40 opacity-[0.07]' },
    { element: DogProfile, className: 'absolute right-[10%] bottom-8 h-36 w-44 opacity-[0.06] hidden sm:block' },
    { element: Syringe, className: 'absolute right-[28%] top-12 h-32 w-16 opacity-[0.06] hidden md:block' },
    { element: MedicalCross, className: 'absolute right-[18%] bottom-28 h-20 w-20 opacity-[0.06]' },
    { element: ClipboardMedical, className: 'absolute right-[34%] bottom-12 h-28 w-24 opacity-[0.05] hidden lg:block' },
    { element: PawPrint, className: 'absolute right-[8%] top-1/2 h-20 w-20 opacity-[0.07] rotate-12' },
    { element: CatSitting, className: 'absolute right-[22%] bottom-4 h-28 w-28 opacity-[0.05] hidden md:block' },
    { element: Thermometer, className: 'absolute right-[40%] top-20 h-28 w-14 opacity-[0.05] hidden xl:block' },
    { element: PawPrint, className: 'absolute left-4 top-32 h-12 w-12 opacity-[0.04] -rotate-12' },
  ],
}

export function PetVectorBackground({
  variant,
  tone = 'light',
  className,
}: PetVectorBackgroundProps) {
  const items = layouts[variant]

  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        toneClass[tone],
        className,
      )}
      aria-hidden="true"
    >
      {items.map(({ element: Icon, className: iconClass }, index) => (
        <Icon key={`${variant}-${index}`} className={iconClass} />
      ))}
    </div>
  )
}
