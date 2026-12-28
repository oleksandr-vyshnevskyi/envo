import { coursesMetadata, CoursesView } from '@/views/CoursesView'

export const metadata = coursesMetadata('en')

export default function CoursesPage() {
  return <CoursesView locale="en" />
}
