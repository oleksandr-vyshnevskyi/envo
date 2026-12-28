import { policyMetadata, PolicyView } from '@/views/PolicyView'

export const metadata = policyMetadata('uk')

export default function PolicyPage() {
  return <PolicyView locale="uk" />
}
