import { coursesMetadata, CoursesView } from '@/views/CoursesView'

export const metadata = coursesMetadata('pl')

export default function CoursesPage() {
  return <CoursesView locale="pl" />
}
