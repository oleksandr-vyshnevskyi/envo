import { getCopy, type Locale } from '@/content'
import { getFaq, getSettings } from '@/lib/data'

import styles from './Faq.module.css'

export const Faq = async ({ page, locale }: { page: 'kursy' | 'lekcja'; locale: Locale }) => {
  const { faq: copy, actions } = getCopy(locale)
  const [items, { telegram }] = await Promise.all([getFaq(page, locale), getSettings()])

  if (items.length === 0) return null

  const half = Math.ceil(items.length / 2)
  const columns = [items.slice(0, half), items.slice(half)].filter((column) => column.length > 0)

  return (
    <section aria-labelledby="pytania" className={styles.section}>
      <div className={styles.head}>
        <h2 id="pytania" className="title">
          {copy.title}
        </h2>
        <p className="muted narrow">
          {copy.lead}{' '}
          <a href={telegram} data-umami-event="Telegram">
            {actions.telegram}
          </a>
        </p>
      </div>
      <div className={styles.columns}>
        {columns.map((column) => (
          <div key={column[0].id} className={styles.column}>
            {column.map(({ id, question, answer }) => (
              <details key={id}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
