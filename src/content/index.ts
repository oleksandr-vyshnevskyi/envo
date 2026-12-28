import { en } from './en'
import { pl, type Copy } from './pl'
import { uk } from './uk'

import type { Locale } from './locales'

const dictionaries: Record<Locale, Copy> = { pl, uk, en }

export const getCopy = (locale: Locale): Copy => dictionaries[locale]

export * from './locales'
export type { Copy, CourseKey } from './pl'
