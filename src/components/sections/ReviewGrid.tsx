import { ReviewCard } from '@/components/ui/ReviewCard'
import type { ReviewView } from '@/lib/data'

import styles from './ReviewGrid.module.css'

type Props = { reviews: ReviewView[]; columns?: 2 | 3; showTeacher?: boolean }

export const ReviewGrid = ({ reviews, columns = 2, showTeacher }: Props) => (
  <div className={styles.grid} data-columns={columns}>
    {reviews.map((review) => (
      <ReviewCard key={review.id} review={review} showTeacher={showTeacher} />
    ))}
  </div>
)
