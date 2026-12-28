import { Cast } from '@/components/sections/Cast'
import { Founder } from '@/components/sections/Founder'
import { Methods } from '@/components/sections/Methods'
import { NameMeaning } from '@/components/sections/NameMeaning'
import { PhotoHero } from '@/components/sections/PhotoHero'
import { SignUp } from '@/components/sections/SignUp'
import { getCopy, type Locale } from '@/content'
import { getTeachers } from '@/lib/data'
import { getRoutes } from '@/lib/routes'
import { pageMetadata } from '@/lib/seo'

import styles from './AboutView.module.css'

export const aboutMetadata = (locale: Locale) => {
  const { about, nav } = getCopy(locale)
  return pageMetadata(locale, {
    title: nav.about,
    description: about.lead,
    path: getRoutes(locale).about,
  })
}

export const AboutView = async ({ locale }: { locale: Locale }) => {
  const { about } = getCopy(locale)
  const teachers = await getTeachers(locale)

  return (
    <>
      <PhotoHero
        locale={locale}
        title={about.title}
        lead={about.lead}
        image="/images/o-szkole.jpg"
        position="40% 40%"
        hasButton={false}
      />
      <Founder locale={locale} />
      <NameMeaning locale={locale} />
      <Methods locale={locale} />
      <div className={styles.cast}>
        <Cast teachers={teachers} />
      </div>
      <SignUp locale={locale} />
    </>
  )
}
