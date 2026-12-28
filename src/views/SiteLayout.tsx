import '@/styles/globals.css'

import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import type { ReactNode } from 'react'
import { preload } from 'react-dom'

import { CopyProvider, type ClientCopy } from '@/components/CopyProvider'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { ScrollEffects } from '@/components/layout/ScrollEffects'
import { getCopy, type Locale } from '@/content'
import { siteUrl } from '@/lib/seo'

const fonts: Record<Locale, string[]> = {
  uk: ['display-cyrillic', 'text-cyrillic', 'text-latin'],
  pl: ['display-latin', 'display-latin-ext', 'text-latin', 'text-latin-ext'],
  en: ['display-latin', 'text-latin'],
}

const umamiId = process.env.NEXT_PUBLIC_UMAMI_ID
const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SRC || 'https://cloud.umami.is/script.js'

export const siteViewport: Viewport = { themeColor: '#0B2230' }

export const siteMetadata = (locale: Locale): Metadata => {
  const { site, home } = getCopy(locale)
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${home.title} | ${site.name}`, template: `%s | ${site.name}` },
    description: site.description,
  }
}

const getClientCopy = (locale: Locale): ClientCopy => {
  const {
    site,
    nav,
    actions,
    levels,
    cast,
    score,
    reviews,
    picker,
    teachers,
    certificates,
    form,
    error,
  } = getCopy(locale)
  return {
    site,
    nav,
    actions,
    levels,
    cast,
    score,
    reviews,
    picker,
    teachers,
    certificates,
    form,
    error,
  }
}

export const SiteLayout = ({ locale, children }: { locale: Locale; children: ReactNode }) => {
  for (const font of fonts[locale]) {
    preload(`/fonts/${font}.woff2`, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })
  }

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body>
        <CopyProvider locale={locale} copy={getClientCopy(locale)}>
          <a href="#tresc" className="button skip">
            {getCopy(locale).nav.skip}
          </a>
          <Header />
          <main id="tresc" tabIndex={-1}>
            {children}
          </main>
          <Footer locale={locale} />
          <ScrollEffects />
        </CopyProvider>
        {umamiId && (
          <Script
            src={umamiSrc}
            data-website-id={umamiId}
            data-domains={new URL(siteUrl).hostname}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  )
}
