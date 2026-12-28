'use client'

import { useCopy } from '@/components/CopyProvider'
import type { ReviewView } from '@/lib/data'

import { Stars } from './Stars'
import styles from './ReviewCard.module.css'

type Props = { review: ReviewView; showTeacher?: boolean }

export const ReviewCard = ({ review, showTeacher = true }: Props) => {
  const copy = useCopy().copy.reviews
  const details = [
    review.course,
    showTeacher && review.teacher ? `${copy.teacher}: ${review.teacher.name}` : '',
  ].filter(Boolean)

  return (
    <figure className={styles.card}>
      <Stars />
      <blockquote lang={review.language} className={styles.text}>
        {review.text}
      </blockquote>
      <figcaption className={styles.caption}>
        <strong>{review.author}</strong>
        {details.join(', ')}
      </figcaption>
    </figure>
  )
}
