import { reviewsMetadata, ReviewsView } from '@/views/ReviewsView'

export const metadata = reviewsMetadata('en')

export default function ReviewsPage() {
  return <ReviewsView locale="en" />
}
