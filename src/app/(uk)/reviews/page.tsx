import { reviewsMetadata, ReviewsView } from '@/views/ReviewsView'

export const metadata = reviewsMetadata('uk')

export default function ReviewsPage() {
  return <ReviewsView locale="uk" />
}
