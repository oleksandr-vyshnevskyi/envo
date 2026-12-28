'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import { useCopy } from '@/components/CopyProvider'
import { Photo } from '@/components/ui/Photo'
import type { TeacherView } from '@/lib/data'

import styles from './TeacherPicker.module.css'

export const TeacherPicker = ({ teachers }: { teachers: TeacherView[] }) => {
  const { copy, routes } = useCopy()
  const { picker } = copy
  const rowRef = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const updateEdges = () => {
    const row = rowRef.current
    if (!row) return
    const start = row.scrollLeft < 8
    const end = row.scrollLeft > row.scrollWidth - row.clientWidth - 8
    setEdges((last) => (last.start === start && last.end === end ? last : { start, end }))
  }

  useEffect(() => {
    const row = rowRef.current
    if (!row) return
    const observer = new ResizeObserver(updateEdges)
    observer.observe(row)
    return () => observer.disconnect()
  }, [])

  const move = (direction: 1 | -1) => {
    const row = rowRef.current
    const card = row?.firstElementChild as HTMLElement | null
    if (!row || !card) return
    const isCalm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    row.scrollBy({
      left: direction * (card.offsetWidth + 14),
      behavior: isCalm ? 'auto' : 'smooth',
    })
  }

  if (teachers.length === 0) return null

  return (
    <section aria-labelledby="wybor" className={styles.section}>
      <div className={styles.head}>
        <div>
          <h2 id="wybor" className="title">
            {picker.title}
          </h2>
          <p className="muted">{picker.lead}</p>
        </div>
        <div className={styles.arrows} data-hidden={edges.start && edges.end}>
          <button
            type="button"
            aria-label={picker.previous}
            aria-disabled={edges.start}
            onClick={() => move(-1)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26">
              <path d="M20 12H4M11 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={picker.next}
            aria-disabled={edges.end}
            onClick={() => move(1)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26">
              <path d="M4 12h16M13 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <div
        ref={rowRef}
        role="group"
        aria-label={picker.group}
        className={styles.row}
        onScroll={updateEdges}
      >
        {teachers.map((teacher) => (
          <Link key={teacher.slug} href={routes.teacher(teacher.slug)} className={styles.card}>
            <span className={styles.frame}>
              {teacher.photo && (
                <Photo
                  picture={teacher.photo}
                  alt=""
                  sizes="(max-width: 1039px) 76vw, 25vw"
                  position="50% 20%"
                />
              )}
            </span>
            <span className={styles.name}>{teacher.name}</span>
            <span className={styles.focus}>{teacher.focus}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
