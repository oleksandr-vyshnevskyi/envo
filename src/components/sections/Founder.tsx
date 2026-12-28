import Link from 'next/link'

import { Photo } from '@/components/ui/Photo'
import { getCopy, type Locale } from '@/content'
import { getTeachers } from '@/lib/data'
import { getRoutes } from '@/lib/routes'

import styles from './Founder.module.css'

export const Founder = async ({ locale }: { locale: Locale }) => {
  const { about, actions } = getCopy(locale)
  const teachers = await getTeachers(locale)
  const founder = teachers.find(({ slug }) => slug === about.founder)

  return (
    <section aria-labelledby="zalozycielka" className={styles.section}>
      {founder?.photo && (
        <div className={styles.frame}>
          <Photo
            picture={founder.photo}
            alt={about.founderAlt}
            sizes="(max-width: 767px) 92vw, 520px"
          />
        </div>
      )}
      <div className={styles.text}>
        <h2 id="zalozycielka">{about.quote}</h2>
        {about.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
        {founder && (
          <Link href={getRoutes(locale).teacher(founder.slug)} className="button">
            {actions.meet} {founder.nameWhom}
          </Link>
        )}
      </div>
    </section>
  )
}
