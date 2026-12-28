import type { Metadata } from 'next'

import { getCopy } from '@/content'
import { NotFoundView } from '@/views/NotFoundView'

export const metadata: Metadata = { title: getCopy('pl').notFound.title }

export default function NotFound() {
  return <NotFoundView locale="pl" />
}
