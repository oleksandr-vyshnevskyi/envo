import { getCopy, type Locale } from '@/content'
import { getPackages } from '@/lib/data'
import { countLessons } from '@/lib/packages'
import { formatPrice } from '@/lib/prices'

import styles from './Packages.module.css'

export const Packages = async ({ locale }: { locale: Locale }) => {
  const copy = getCopy(locale).prices.packages
  const packages = await getPackages()

  if (packages.length === 0) return null

  return (
    <section aria-labelledby="pakiety" className={styles.section}>
      <div className={styles.head}>
        <h2 id="pakiety">{copy.title}</h2>
        <p>{copy.lead}</p>
      </div>
      <ul className={styles.list}>
        {packages.map(({ lessons, freeLessons, firstOnly, price, before }) => {
          const { main, second } = formatPrice(price, locale)
          return (
            <li key={lessons}>
              <h3>{countLessons(lessons, copy, locale)}</h3>
              <p className={styles.price}>{main}</p>
              {second && <p className={styles.second}>{second}</p>}
              {before && (
                <p className={styles.note}>
                  {copy.instead} {formatPrice(before, locale).main}
                  {firstOnly && `, ${copy.first}`}
                </p>
              )}
              {freeLessons > 0 && (
                <p className={styles.note}>{copy.gift(countLessons(freeLessons, copy, locale))}</p>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
