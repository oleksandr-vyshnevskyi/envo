import { reviewsMetadata, ReviewsView } from '@/views/ReviewsView'

export const metadata = reviewsMetadata('pl')

export default function ReviewsPage() {
  return <ReviewsView locale="pl" />
}
