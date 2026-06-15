import type { Locale } from './types'
import { messages } from './messages'

function lookup(obj: Record<string, unknown>, key: string): string | undefined {
  const parts = key.split('.')
  let cur: unknown = obj
  for (const part of parts) {
    if (!cur || typeof cur !== 'object' || !(part in cur)) return undefined
    cur = (cur as Record<string, unknown>)[part]
  }
  return typeof cur === 'string' ? cur : undefined
}

export function translate(
  locale: Locale,
  key: string,
  vars?: Record<string, string>,
): string {
  let value = lookup(messages[locale] as Record<string, unknown>, key) ?? key
  if (vars) {
    for (const [name, replacement] of Object.entries(vars)) {
      value = value.replace(`{${name}}`, replacement)
    }
  }
  return value
}
