import type { Metadata } from 'next'

import { getCopy, localeNames, locales, type Locale } from '@/content'

import { getAlternates } from './routes'

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

type Page = { title?: string; description: string; path: string }

export const pageMetadata = (locale: Locale, { title, description, path }: Page): Metadata => {
  const { site, home } = getCopy(locale)

  const fullTitle = `${title ?? home.title} | ${site.name}`

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path, languages: getAlternates(path, locale) },
    openGraph: {
      type: 'website',
      locale: localeNames[locale].og,
      alternateLocale: locales
        .filter((item) => item !== locale)
        .map((item) => localeNames[item].og),
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
      images: [{ url: `/images/og-${locale}.jpg`, width: 1200, height: 630, alt: home.title }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
