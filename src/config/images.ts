/**
 * Recovered Net Vet photography and branding — sourced from netvet.hu and
 * netvetlehel.hu (Asset Recovery Report). Local paths under /public/images/.
 */
export const siteImages = {
  /** Unsplash — puppy receiving care (photo-1577175889968-f551f5944abd). */
  hero: '/images/hero/pet-care-hero.jpg',
  heroTexture: '/images/heritage/hero-info-bg.jpg',
  founder: '/images/heritage/founder-nagy-elek.jpeg',
  ct: '/images/clinical/ct-boritokep.jpg',
  logo: '/images/brand/logo-512.png',
  favicon: '/favicon.ico',
  clinics: {
    'nogradi-17': '/images/heritage/nogradi-campus.jpg',
    'nogradi-22': '/images/heritage/nogradi-22-building.jpg',
    'lehel-20': '/images/heritage/lehel-exterior.png',
  },
  team: {
    'dr-nagy-zsolt': '/images/team/dr-nagy-zsolt.jpg',
    'dr-toldi-eva': '/images/team/dr-toldi-eva.jpg',
    'dr-nagy-otilia': '/images/team/dr-nagy-otilia.jpg',
    'dr-torok-viktor': '/images/team/dr-torok-viktor.jpg',
    'dr-krizsan-janos': '/images/team/dr-krizsan-janos.jpg',
    'dr-makszin-vivien': '/images/team/dr-makszin-vivien.jpg',
  },
} as const

export function teamPhoto(id: string): string | undefined {
  return siteImages.team[id as keyof typeof siteImages.team]
}

export function clinicPhoto(clinicId: string): string | undefined {
  return siteImages.clinics[clinicId as keyof typeof siteImages.clinics]
}

/** Equipment with dedicated photography in the asset library. */
export function equipmentPhoto(equipmentId: string): string | undefined {
  if (equipmentId === 'ct') return siteImages.ct
  return undefined
}

/** Catalog / detail imagery — dedicated equipment photo, else primary clinic exterior. */
export function equipmentCatalogPhoto(
  equipmentId: string,
  clinicIds: string[],
): string | undefined {
  const dedicated = equipmentPhoto(equipmentId)
  if (dedicated) return dedicated
  const primaryClinic = clinicIds[0]
  if (primaryClinic) return clinicPhoto(primaryClinic)
  return undefined
}

/** Facility card imagery — CT for imaging units, else clinic exterior. */
export function facilityCatalogPhoto(
  facilityId: string,
  clinicId: string,
): string | undefined {
  if (facilityId === 'nogradi-17-primary' || facilityId === 'nogradi-22-surgery') {
    return siteImages.ct
  }
  return clinicPhoto(clinicId)
}
