import Link from 'next/link'

import { Photo } from '@/components/ui/Photo'
import { getCopy, type CourseKey, type Locale } from '@/content'
import { getPackages, getPrices } from '@/lib/data'
import { getPromo } from '@/lib/packages'
import { formatPrice } from '@/lib/prices'
import { getRoutes } from '@/lib/routes'

import styles from './HomePrices.module.css'

export const HomePrices = async ({ locale }: { locale: Locale }) => {
  const { prices: copy, goals } = getCopy(locale)
  const routes = getRoutes(locale)
  const [prices, packages] = await Promise.all([getPrices(locale), getPackages()])

  return (
    <section aria-labelledby="repertuar" className={styles.section}>
      <h2 id="repertuar" className="title">
        {copy.title}
      </h2>
      <ul className={styles.list}>
        {prices
          .filter((price) => price.onHome)
          .map((price) => (
            <li key={price.id} className={styles.item}>
              {price.photo && (
                <Photo
                  picture={price.photo}
                  alt=""
                  sizes="(max-width: 1039px) 92vw, 19vw"
                  className={styles.photo}
                />
              )}
              <h3>
                {price.name}
                {price.popular && <span>{copy.popular}</span>}
              </h3>
              <p className={`muted ${styles.text}`}>{price.description}</p>
              <div className={styles.rates}>
                {price.rates.map((rate) => {
                  const { main, second } = formatPrice(rate, locale)
                  return (
                    <p key={rate.minutes}>
                      <strong>{main}</strong>
                      {second && <span>{second}</span>}
                      {copy.per} {rate.minutes} {copy.minutes}
                    </p>
                  )
                })}
              </div>
            </li>
          ))}
      </ul>
      <div className={styles.goals}>
        <h3>{copy.goalTitle}</h3>
        <div>
          {goals.items
            .filter((goal) => goal.short)
            .map((goal) => (
              <Link key={goal.short} href={routes.course(goal.course as CourseKey)}>
                {goal.short}
              </Link>
            ))}
        </div>
      </div>
      <p className={`muted ${styles.note}`}>
        {getPromo(packages, copy.packages, locale)} {copy.same}
      </p>
      <Link href={routes.courses} className="button">
        {copy.full}
      </Link>
    </section>
  )
}
