import { clinics } from '@/data/netvet'
import {
  ClinicDetailPanel,
  LocationsEmergencyNote,
} from '@/components/sections/locations/ClinicDetailPanel'

export function ClinicRegistry() {
  return (
    <div className="space-y-0 border border-parchment-200">
      {clinics.map((clinic, index) => (
        <ClinicDetailPanel key={clinic.id} clinic={clinic} variant="summary" index={index} />
      ))}
      <LocationsEmergencyNote />
    </div>
  )
}
