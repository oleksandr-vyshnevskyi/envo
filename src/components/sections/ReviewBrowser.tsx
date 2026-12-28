'use client'

import { useRef, useState, type ReactNode } from 'react'

import { useCopy } from '@/components/CopyProvider'
import { Chips } from '@/components/ui/Chips'
import { Reveal } from '@/components/ui/Reveal'
import { ReviewCard } from '@/components/ui/ReviewCard'
import type { ReviewView } from '@/lib/data'
import { useEntrance } from '@/lib/useEntrance'

import styles from './ReviewBrowser.module.css'

type Props = { reviews: ReviewView[]; children: ReactNode }

export const ReviewBrowser = ({ reviews, children }: Props) => {
  const { reviews: copy, score } = useCopy().copy
  const listRef = useRef<HTMLElement>(null)
  const [teacher, setTeacher] = useState('')
  useEntrance(listRef, teacher)
  const teachers = new Map<string, string>(
    reviews.flatMap((review) =>
      review.teacher ? [[review.teacher.slug, review.teacher.name] as const] : [],
    ),
  )
  const items = [
    { value: '', name: copy.everyone },
    ...[...teachers].map(([value, name]) => ({ value, name })),
  ]
  const visible = teacher ? reviews.filter((review) => review.teacher?.slug === teacher) : reviews

  return (
    <>
      <section className={styles.filter}>
        <p>{copy.filter}</p>
        <Chips label={copy.filter} items={items} value={teacher} onChange={setTeacher} />
      </section>
      <Reveal isOpen={!teacher || teacher === score.teacher}>{children}</Reveal>
      <section ref={listRef} aria-label={copy.title} aria-live="polite" className={styles.list}>
        {visible.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
        {visible.length === 0 && <p>{copy.empty}</p>}
      </section>
    </>
  )
}
