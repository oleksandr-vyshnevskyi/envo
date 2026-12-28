import { policyMetadata, PolicyView } from '@/views/PolicyView'

export const metadata = policyMetadata('pl')

export default function PolicyPage() {
  return <PolicyView locale="pl" />
}
