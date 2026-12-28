import type { CSSProperties } from 'react'

import { Photo } from '@/components/ui/Photo'
import { getCopy, type Locale } from '@/content'
import type { TeacherView } from '@/lib/data'
import { getRoutes } from '@/lib/routes'

import styles from './TeacherHero.module.css'

export const TeacherHero = ({ teacher, locale }: { teacher: TeacherView; locale: Locale }) => {
  const { actions, teachers: copy } = getCopy(locale)
  const picture = teacher.pagePhoto ?? teacher.cutout ?? teacher.photo

  return (
    <section
      className={styles.hero}
      data-hero="light"
      style={
        {
          '--letters': Math.max(teacher.name.length, 3),
          '--ratio': picture ? (picture.width / picture.height).toFixed(3) : 1,
        } as CSSProperties
      }
    >
      <div className={styles.stage}>
        <h1 className={styles.name}>{teacher.name}</h1>
        {picture && (
          <div className={styles.person}>
            <Photo
              picture={picture}
              alt={`${teacher.name}, ${copy.role}`}
              sizes="(max-width: 1039px) 92vw, 46vw"
              eager
            />
          </div>
        )}
      </div>
      <div className={styles.text}>
        <p lang={teacher.quote ? 'en' : undefined} className={styles.phrase}>
          {teacher.quote || teacher.focus}
        </p>
        <p className={styles.focus}>{teacher.quote ? teacher.focus : teacher.summary}</p>
        <a href={getRoutes(locale).form} className={`button ${styles.link}`}>
          {actions.lessonWith} {teacher.nameWith}
        </a>
      </div>
    </section>
  )
}
