import Link from 'next/link'

import { getCopy, type CourseKey, type Locale } from '@/content'
import { getPackages, getPrices } from '@/lib/data'
import { getPromo } from '@/lib/packages'
import { formatPrice, getCourseOffers } from '@/lib/prices'
import { getRoutes } from '@/lib/routes'

import styles from './CoursePrice.module.css'

export const CoursePrice = async ({ course, locale }: { course: CourseKey; locale: Locale }) => {
  const { prices: copy } = getCopy(locale)
  const [prices, packages] = await Promise.all([getPrices(locale), getPackages()])
  const offers = getCourseOffers(course, prices, copy.kinds)

  if (offers.length === 0) return null

  return (
    <section aria-label={copy.label} className={styles.section}>
      <div className={styles.offers}>
        {offers.map((offer) => {
          const { main, second } = formatPrice(offer, locale)
          return (
            <p key={`${offer.label}-${offer.minutes}`}>
              <strong>{main}</strong>
              {offer.label}, {offer.minutes} {copy.minutes}
              {second && <span>{second}</span>}
            </p>
          )
        })}
      </div>
      <div className={styles.more}>
        <p>{getPromo(packages, copy.packages, locale) || copy.free}</p>
        <Link href={getRoutes(locale).courses} className="button button-outline">
          {copy.all}
        </Link>
      </div>
    </section>
  )
}
