import type { Locale } from '../types'
import { en } from './en'
import { hu } from './hu'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type MessageTree = Record<string, any>

export const messages: Record<Locale, MessageTree> = { hu, en }
