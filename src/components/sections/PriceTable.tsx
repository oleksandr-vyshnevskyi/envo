import { getCopy, type Locale } from '@/content'
import { getPackages, getPrices } from '@/lib/data'
import { getPromo } from '@/lib/packages'
import { formatPrice } from '@/lib/prices'

import styles from './PriceTable.module.css'

export const PriceTable = async ({ locale }: { locale: Locale }) => {
  const { prices: copy } = getCopy(locale)
  const [prices, packages] = await Promise.all([getPrices(locale), getPackages()])

  return (
    <section aria-labelledby="ceny" className={styles.section}>
      <div className={styles.head}>
        <h2 id="ceny" className="title">
          {copy.title}
        </h2>
        <p className="muted narrow">
          {copy.free} {getPromo(packages, copy.packages, locale)}
        </p>
      </div>
      <ul className={styles.list}>
        {prices.map((price) => (
          <li key={price.id}>
            <h3>{price.name}</h3>
            <p className={`muted ${styles.text}`}>{price.description}</p>
            <div className={styles.rates}>
              {price.rates.map((rate) => {
                const { main, second } = formatPrice(rate, locale)
                return (
                  <p key={rate.minutes}>
                    <strong>{main}</strong>
                    {second && <span>{second}</span>}
                    {rate.minutes} {copy.minutes}
                  </p>
                )
              })}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
