import { Photo } from '@/components/ui/Photo'
import { getCopy, type Locale } from '@/content'
import { getPrices } from '@/lib/data'

import styles from './Formats.module.css'

export const Formats = async ({ locale }: { locale: Locale }) => {
  const prices = await getPrices(locale)
  const formats = prices.flatMap(({ id, name, photo }) => (photo ? [{ id, name, photo }] : []))

  if (formats.length === 0) return null

  return (
    <section aria-label={getCopy(locale).prices.formats} className={styles.row}>
      {formats.map(({ id, name, photo }) => (
        <div key={id} className={styles.card}>
          <Photo picture={photo} alt="" sizes="(max-width: 1039px) 100vw, 25vw" />
          <p>{name}</p>
        </div>
      ))}
    </section>
  )
}
