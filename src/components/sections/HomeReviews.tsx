import Link from 'next/link'

import { getCopy, type Locale } from '@/content'
import { getHomeReviews } from '@/lib/data'
import { getRoutes } from '@/lib/routes'

import styles from './HomeReviews.module.css'
import { ReviewGrid } from './ReviewGrid'
import { Score } from './Score'

export const HomeReviews = async ({ locale }: { locale: Locale }) => {
  const { reviews: copy } = getCopy(locale)
  const reviews = await getHomeReviews(locale)

  return (
    <section aria-labelledby="recenzje" className={styles.section}>
      <div className="section-head">
        <h2 id="recenzje" className="title">
          {copy.title}
        </h2>
        <p className="muted narrow">{copy.homeLead}</p>
      </div>
      <Score locale={locale} />
      <div className={styles.list}>
        <ReviewGrid reviews={reviews} columns={3} />
        <Link href={getRoutes(locale).reviews} className="button">
          {copy.all}
        </Link>
      </div>
    </section>
  )
}
