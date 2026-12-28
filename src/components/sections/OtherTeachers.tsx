import Link from 'next/link'

import { Photo } from '@/components/ui/Photo'
import { getCopy, type Locale } from '@/content'
import type { TeacherView } from '@/lib/data'
import { getRoutes } from '@/lib/routes'

import styles from './OtherTeachers.module.css'

export const OtherTeachers = ({
  teachers,
  locale,
}: {
  teachers: TeacherView[]
  locale: Locale
}) => {
  if (teachers.length === 0) return null

  return (
    <section aria-labelledby="inni" className={styles.section}>
      <h2 id="inni">{getCopy(locale).teachers.others}</h2>
      <div className={styles.grid} data-count={teachers.length}>
        {teachers.map(({ slug, name, photo }) => (
          <Link key={slug} href={getRoutes(locale).teacher(slug)}>
            {photo && (
              <Photo
                picture={photo}
                alt=""
                sizes="(max-width: 767px) 50vw, 33vw"
                position="50% 20%"
              />
            )}
            <span>{name}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
