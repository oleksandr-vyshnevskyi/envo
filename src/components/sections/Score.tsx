import { Stars } from '@/components/ui/Stars'
import { getCopy, type Locale } from '@/content'

import styles from './Score.module.css'

export const Score = ({ locale }: { locale: Locale }) => {
  const { score } = getCopy(locale)

  return (
    <section aria-label={score.label} className={styles.section}>
      <figure className={styles.figure}>
        <Stars width={181} />
        <blockquote>{score.quote}</blockquote>
        <figcaption>
          <strong>{score.author}</strong>, {score.details}
        </figcaption>
      </figure>
      <div role="img" aria-label={score.description} className={styles.scale}>
        <div className={styles.track} />
        <div className={styles.before} />
        <div className={styles.after} data-grow />
        <p className={styles.start}>
          <strong>{score.before.value}</strong>
          {score.before.text}
        </p>
        <p className={styles.end}>
          <strong>{score.after.value}</strong>
          {score.after.text}
        </p>
      </div>
    </section>
  )
}
