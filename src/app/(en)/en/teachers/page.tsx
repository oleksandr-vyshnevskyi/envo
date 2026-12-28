import { teachersMetadata, TeachersView } from '@/views/TeachersView'

export const metadata = teachersMetadata('en')

export default function TeachersPage() {
  return <TeachersView locale="en" />
}
