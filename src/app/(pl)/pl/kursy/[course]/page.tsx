import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { courseSlugs, getCourseKey } from '@/lib/routes'
import { courseMetadata, CourseView } from '@/views/CourseView'

type Props = { params: Promise<{ course: string }> }

export const generateStaticParams = () =>
  Object.values(courseSlugs.pl).map((course) => ({ course }))

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const course = getCourseKey('pl', (await params).course)
  return course ? courseMetadata('pl', course) : {}
}

export default async function CoursePage({ params }: Props) {
  const course = getCourseKey('pl', (await params).course)
  if (!course) notFound()
  return <CourseView locale="pl" course={course} />
}
