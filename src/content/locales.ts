export const locales = ['uk', 'pl', 'en'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'uk'

export const localeNames: Record<Locale, { full: string; og: string }> = {
  uk: { full: 'Українська', og: 'uk_UA' },
  pl: { full: 'Polski', og: 'pl_PL' },
  en: { full: 'English', og: 'en_GB' },
}
