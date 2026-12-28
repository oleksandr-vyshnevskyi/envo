import { teachersMetadata, TeachersView } from '@/views/TeachersView'

export const metadata = teachersMetadata('pl')

export default function TeachersPage() {
  return <TeachersView locale="pl" />
}
