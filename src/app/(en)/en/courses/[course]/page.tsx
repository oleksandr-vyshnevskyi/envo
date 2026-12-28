import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { courseSlugs, getCourseKey } from '@/lib/routes'
import { courseMetadata, CourseView } from '@/views/CourseView'

type Props = { params: Promise<{ course: string }> }

export const generateStaticParams = () =>
  Object.values(courseSlugs.en).map((course) => ({ course }))

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const course = getCourseKey('en', (await params).course)
  return course ? courseMetadata('en', course) : {}
}

export default async function CoursePage({ params }: Props) {
  const course = getCourseKey('en', (await params).course)
  if (!course) notFound()
  return <CourseView locale="en" course={course} />
}
