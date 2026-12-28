import { teachersMetadata, TeachersView } from '@/views/TeachersView'

export const metadata = teachersMetadata('uk')

export default function TeachersPage() {
  return <TeachersView locale="uk" />
}
