'use client'

import Link from 'next/link'
import { useRef, useState, type MouseEvent } from 'react'

import { useCopy } from '@/components/CopyProvider'
import { Photo } from '@/components/ui/Photo'
import { Stars } from '@/components/ui/Stars'
import type { TeacherView } from '@/lib/data'
import { useEntrance } from '@/lib/useEntrance'

import styles from './Cast.module.css'

export const Cast = ({ teachers }: { teachers: TeacherView[] }) => {
  const { copy, routes } = useCopy()
  const { cast, actions } = copy
  const rowRef = useRef<HTMLDivElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  useEntrance(detailsRef, current)
  const teacher = teachers[current]

  if (!teacher) return null

  const syncWithScroll = () => {
    const row = rowRef.current
    if (!row) return
    const max = row.scrollWidth - row.clientWidth
    if (max < 20) return
    const index = Math.round((row.scrollLeft / max) * (teachers.length - 1))
    if (index !== current && teachers[index]) setCurrent(index)
  }

  const selectFirst = (event: MouseEvent, index: number) => {
    const row = rowRef.current
    const isSwiper = row && row.scrollWidth - row.clientWidth >= 20
    const isKeyboard = event.detail === 0
    if (isSwiper || isKeyboard || index === current) return
    event.preventDefault()
    setCurrent(index)
  }

  return (
    <section aria-labelledby="obsada">
      <div className="section-head">
        <h2 id="obsada" className="title">
          {cast.title}
        </h2>
        <p className="muted narrow">{cast.lead}</p>
      </div>
      <div
        ref={rowRef}
        role="group"
        aria-label={cast.group}
        className={styles.row}
        onScroll={syncWithScroll}
      >
        {teachers.map((item, index) => (
          <Link
            key={item.slug}
            href={routes.teacher(item.slug)}
            className={styles.card}
            data-active={index === current}
            onClick={(event) => selectFirst(event, index)}
          >
            {item.photo && (
              <Photo
                picture={item.photo}
                alt=""
                sizes="(max-width: 1039px) 84vw, 45vw"
                className={styles.photo}
              />
            )}
            <span className={styles.caption}>
              {item.quote && (
                <span lang="en" className={styles.quote}>
                  {item.quote}
                </span>
              )}
              <span className={styles.name}>{item.name}</span>
            </span>
          </Link>
        ))}
      </div>
      <div ref={detailsRef} className={styles.details}>
        <div className={styles.about}>
          <h3>{teacher.focus}</h3>
          <p className="muted">{teacher.summary}</p>
        </div>
        {teacher.review && (
          <blockquote lang={teacher.review.language} className={styles.review}>
            <Stars width={106} />
            {teacher.review.text}
            <footer>{teacher.review.author}</footer>
          </blockquote>
        )}
        <div className={styles.links}>
          <a href={routes.form} className="button">
            {actions.lessonWith} {teacher.nameWith}
          </a>
          <Link href={routes.teacher(teacher.slug)}>
            {actions.meet} {teacher.nameWhom}
          </Link>
        </div>
      </div>
    </section>
  )
}
