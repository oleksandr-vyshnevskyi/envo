import { coursesMetadata, CoursesView } from '@/views/CoursesView'

export const metadata = coursesMetadata('uk')

export default function CoursesPage() {
  return <CoursesView locale="uk" />
}
