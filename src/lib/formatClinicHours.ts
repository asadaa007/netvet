import type { DayHours } from '@/data/netvet/types'

export type HoursFormatLabels = {
  monFri: string
  saturday: string
  closed: string
}

const WEEKDAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'] as const

/** Format a netvet opening-hours schedule into human-readable lines. */
export function formatClinicHours(
  schedule: DayHours[],
  labels: HoursFormatLabels,
): string[] {
  const lines: string[] = []
  const weekday = schedule.filter((d) =>
    WEEKDAYS.includes(d.day as (typeof WEEKDAYS)[number]),
  )
  const openWeekdays = weekday.filter((d) => !d.closed && d.ranges.length > 0)

  if (openWeekdays.length > 0) {
    const first = openWeekdays[0]!.ranges[0]
    const uniform =
      first &&
      openWeekdays.length === 5 &&
      openWeekdays.every(
        (d) =>
          d.ranges[0]?.open === first.open && d.ranges[0]?.close === first.close,
      )

    if (uniform) {
      lines.push(`${labels.monFri} ${first.open}–${first.close}`)
    }
  }

  const saturday = schedule.find((d) => d.day === 'saturday')
  if (saturday && !saturday.closed && saturday.ranges[0]) {
    const r = saturday.ranges[0]
    lines.push(`${labels.saturday} ${r.open}–${r.close}`)
  }

  return lines
}
