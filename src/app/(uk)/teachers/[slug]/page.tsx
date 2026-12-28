import type { Metadata } from 'next'

import { getTeachers } from '@/lib/data'
import { teacherMetadata, TeacherView } from '@/views/TeacherView'

type Props = { params: Promise<{ slug: string }> }

export const generateStaticParams = async () =>
  (await getTeachers('uk')).map(({ slug }) => ({ slug }))

export const generateMetadata = async ({ params }: Props): Promise<Metadata> =>
  teacherMetadata('uk', (await params).slug)

export default async function TeacherPage({ params }: Props) {
  return <TeacherView locale="uk" slug={(await params).slug} />
}
