import Link from 'next/link'
import type { CSSProperties } from 'react'

import { Bust } from '@/components/ui/Bust'
import { getCopy, type Locale } from '@/content'
import type { TeacherView } from '@/lib/data'
import { getRoutes } from '@/lib/routes'

import styles from './CastHero.module.css'

const getPlace = (index: number, middle: number) => {
  if (index === 0) return middle
  return index <= middle ? index - 1 : index
}

const getColumns = (count: number) => (count === 4 ? 2 : Math.min(count, 3))

export const CastHero = ({ teachers, locale }: { teachers: TeacherView[]; locale: Locale }) => {
  const { teachers: copy, actions } = getCopy(locale)
  const routes = getRoutes(locale)
  const middle = Math.floor((teachers.length - 1) / 2)

  return (
    <section className={styles.hero} data-hero="light">
      <h1 className={styles.title}>{copy.title}</h1>
      <ul
        className={styles.row}
        style={
          {
            '--count': Math.max(teachers.length, 1),
            '--columns': getColumns(teachers.length),
          } as CSSProperties
        }
      >
        {teachers.map((teacher, index) => {
          const place = getPlace(index, middle)
          return (
            <li key={teacher.slug} style={{ '--place': place } as CSSProperties}>
              <Link
                href={routes.teacher(teacher.slug)}
                aria-label={`${actions.meet} ${teacher.nameWhom}`}
              >
                <Bust teacher={teacher} alt="" sizes="(max-width: 1039px) 46vw, 24vw" />
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
