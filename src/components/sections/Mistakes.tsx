import { getCopy, type Locale } from '@/content'

import styles from './Mistakes.module.css'

export const Mistakes = ({ locale }: { locale: Locale }) => {
  const { mistakes } = getCopy(locale)

  return (
    <section aria-labelledby="bledy" className={styles.section}>
      <h2 id="bledy" className={`title ${styles.title}`}>
        {mistakes.title}
      </h2>
      <p className="narrow">{mistakes.text}</p>
    </section>
  )
}
