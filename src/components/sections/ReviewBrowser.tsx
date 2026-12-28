'use client'

import { useState, type ReactNode } from 'react'

import { useCopy } from '@/components/CopyProvider'
import { Chips } from '@/components/ui/Chips'
import { ReviewCard } from '@/components/ui/ReviewCard'
import type { ReviewView } from '@/lib/data'

import styles from './ReviewBrowser.module.css'

type Props = { reviews: ReviewView[]; children: ReactNode }

export const ReviewBrowser = ({ reviews, children }: Props) => {
  const { reviews: copy, score } = useCopy().copy
  const [teacher, setTeacher] = useState('')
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
      {(!teacher || teacher === score.teacher) && children}
      <section aria-label={copy.title} aria-live="polite" className={styles.list}>
        {visible.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
        {visible.length === 0 && <p>{copy.empty}</p>}
      </section>
    </>
  )
}
