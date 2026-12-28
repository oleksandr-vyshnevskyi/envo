import { getCopy, type Locale } from '@/content'
import { getSettings } from '@/lib/data'
import { getRoutes } from '@/lib/routes'
import { pageMetadata } from '@/lib/seo'

import styles from './PolicyView.module.css'

export const policyMetadata = (locale: Locale) => {
  const { nav, site } = getCopy(locale)
  return pageMetadata(locale, {
    title: nav.policy,
    description: `${nav.policy}, ${site.name}`,
    path: getRoutes(locale).policy,
  })
}

export const PolicyView = async ({ locale }: { locale: Locale }) => {
  const { nav, policy } = getCopy(locale)
  const settings = await getSettings()
  const { date, sections } = policy(settings)

  return (
    <article className={styles.page} data-hero="light">
      <h1>{nav.policy}</h1>
      {date && <p className="muted">{date}</p>}
      <div className={styles.sections}>
        {sections.map(({ title, text }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
      </div>
    </article>
  )
}
