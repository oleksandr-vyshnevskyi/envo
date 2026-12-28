import { Cast } from '@/components/sections/Cast'
import { HomePrices } from '@/components/sections/HomePrices'
import { HomeReviews } from '@/components/sections/HomeReviews'
import { Levels } from '@/components/sections/Levels'
import { Mistakes } from '@/components/sections/Mistakes'
import { PhotoHero } from '@/components/sections/PhotoHero'
import { SignUp } from '@/components/sections/SignUp'
import { JsonLd } from '@/components/ui/JsonLd'
import { getCopy, type Locale } from '@/content'
import { getSettings, getTeachers } from '@/lib/data'
import { getRoutes } from '@/lib/routes'
import { pageMetadata, siteUrl } from '@/lib/seo'

import styles from './HomeView.module.css'

export const homeMetadata = (locale: Locale) =>
  pageMetadata(locale, {
    description: getCopy(locale).site.description,
    path: getRoutes(locale).home,
  })

export const HomeView = async ({ locale }: { locale: Locale }) => {
  const { home, site } = getCopy(locale)
  const [teachers, settings] = await Promise.all([getTeachers(locale), getSettings()])

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'EducationalOrganization',
          name: site.name,
          description: site.description,
          url: new URL(getRoutes(locale).home, siteUrl).href,
          logo: `${siteUrl}/icon.svg`,
          image: `${siteUrl}/images/og-${locale}.jpg`,
          telephone: settings.phone,
          foundingDate: '2021',
          sameAs: [settings.instagram, settings.tiktok, settings.telegram].filter(Boolean),
        }}
      />
      <PhotoHero
        locale={locale}
        size="home"
        title={home.title}
        lead={home.lead}
        image="/images/hero.jpg"
        alt={home.photo}
        position="50% 30%"
        positionNarrow="62% 50%"
      />
      <Levels />
      <Mistakes locale={locale} />
      <div className={styles.cast}>
        <Cast teachers={teachers} />
      </div>
      <HomeReviews locale={locale} />
      <HomePrices locale={locale} />
      <SignUp locale={locale} />
    </>
  )
}
