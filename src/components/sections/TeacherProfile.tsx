import { getCopy, type Locale } from '@/content'
import type { Rate } from '@/lib/data'
import { formatPrice } from '@/lib/prices'
import { getRoutes } from '@/lib/routes'

import styles from './TeacherProfile.module.css'

type Props = {
  locale: Locale
  nameWith: string
  lead: string
  paragraphs: string[]
  facts: { label: string; value: string }[]
  offline: (Rate & { title: string }) | null
}

export const TeacherProfile = ({ locale, nameWith, lead, paragraphs, facts, offline }: Props) => {
  const { actions, prices } = getCopy(locale)
  const price = offline && formatPrice(offline, locale)

  return (
    <section className={styles.section}>
      {lead && <p className={styles.lead}>{lead}</p>}
      <div className={styles.row}>
        <div className={styles.bio}>
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <a href={getRoutes(locale).form} className="button button-main">
            {actions.lessonWith} {nameWith}
          </a>
        </div>
        {(facts.length > 0 || offline) && (
          <dl className={styles.facts}>
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            {offline && price && (
              <div>
                <dt>{offline.title}</dt>
                <dd>
                  {price.main} {prices.per} {offline.minutes} {prices.minutes}
                  {price.second && <span>{price.second}</span>}
                </dd>
              </div>
            )}
          </dl>
        )}
      </div>
    </section>
  )
}
