'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'

import { useCopy } from '@/components/CopyProvider'
import { Photo } from '@/components/ui/Photo'
import { Stars } from '@/components/ui/Stars'
import type { TeacherView } from '@/lib/data'

import styles from './Cast.module.css'

export const Cast = ({ teachers }: { teachers: TeacherView[] }) => {
  const { copy, routes } = useCopy()
  const { cast, actions } = copy
  const rowRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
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

  const pick = (index: number) => {
    setCurrent(index)
    const row = rowRef.current
    if (!row) return
    const max = row.scrollWidth - row.clientWidth
    if (max < 20) return
    const isCalm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    row.scrollTo({
      left: (max * index) / (teachers.length - 1),
      behavior: isCalm ? 'auto' : 'smooth',
    })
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
          <button
            key={item.slug}
            type="button"
            aria-pressed={index === current}
            aria-label={item.name}
            className={styles.card}
            onClick={() => pick(index)}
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
          </button>
        ))}
      </div>
      <div aria-live="polite" className={styles.details}>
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
