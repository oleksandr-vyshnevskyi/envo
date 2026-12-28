import { getCopy, type Locale } from '@/content'

import styles from './NameMeaning.module.css'

export const NameMeaning = ({ locale }: { locale: Locale }) => {
  const { about } = getCopy(locale)

  return (
    <section aria-labelledby="nazwa" className={styles.section}>
      <h2 id="nazwa">{about.nameTitle}</h2>
      {about.name.map(({ word, text }) => (
        <p key={word}>
          <span lang="en" className={styles.word}>
            <span>{word[0]}</span>
            {word.slice(1)}
          </span>
          <span className={styles.text}>{text}</span>
        </p>
      ))}
    </section>
  )
}
