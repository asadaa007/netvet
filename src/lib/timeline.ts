export type TimelineEventKey =
  | 'y1981'
  | 'y2003'
  | 'y2006'
  | 'y2013'
  | 'y2021'
  | 'today'

export const timelineEventOrder: TimelineEventKey[] = [
  'y1981',
  'y2003',
  'y2006',
  'y2013',
  'y2021',
  'today',
]

export const timelineYears: Record<TimelineEventKey, string> = {
  y1981: '1981',
  y2003: '2003',
  y2006: '2006',
  y2013: '2013',
  y2021: '2021',
  today: 'today',
}

/** @deprecated Use timelineEventOrder + i18n `timeline.*` keys */
export const timelineEvents = timelineEventOrder.map((key) => ({
  year: timelineYears[key] === 'today' ? 'Today' : timelineYears[key],
  title: key,
  description: key,
}))
