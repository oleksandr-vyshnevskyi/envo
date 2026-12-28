'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'

import { useCopy } from '@/components/CopyProvider'
import { Chips } from '@/components/ui/Chips'
import { Photo } from '@/components/ui/Photo'
import { Stars } from '@/components/ui/Stars'
import type { TeacherView } from '@/lib/data'
import { useEntrance } from '@/lib/useEntrance'

import styles from './TeacherList.module.css'

export const TeacherList = ({ teachers }: { teachers: TeacherView[] }) => {
  const { copy: texts, routes } = useCopy()
  const { teachers: copy, actions } = texts
  const listRef = useRef<HTMLElement>(null)
  const [need, setNeed] = useState('')
  useEntrance(listRef, need)
  const filters = copy.filters.filter(
    ({ value }) => !value || teachers.some(({ needs }) => needs.includes(value)),
  )
  const visible = need ? teachers.filter(({ needs }) => needs.includes(need)) : teachers

  return (
    <>
      <section className={styles.intro}>
        <p>{copy.lead}</p>
        <Chips label={copy.filter} items={filters} value={need} onChange={setNeed} />
      </section>
      <section ref={listRef} aria-label={copy.list} aria-live="polite" className={styles.list}>
        {visible.map((teacher) => (
          <article key={teacher.slug}>
            <div className={styles.frame}>
              {teacher.photo && (
                <Photo
                  picture={teacher.photo}
                  alt={teacher.name}
                  sizes="(max-width: 767px) 92vw, 460px"
                  position="50% 20%"
                />
              )}
            </div>
            <div className={styles.text}>
              <h2>{teacher.name}</h2>
              <p className={styles.focus}>{teacher.focus}</p>
              <p className={`muted ${styles.summary}`}>{teacher.summary}</p>
              {teacher.review && (
                <blockquote lang={teacher.review.language}>
                  <Stars />
                  {teacher.review.text}
                  <footer>{teacher.review.author}</footer>
                </blockquote>
              )}
              <Link href={routes.teacher(teacher.slug)} className="button">
                {actions.meet} {teacher.nameWhom}
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  )
}
