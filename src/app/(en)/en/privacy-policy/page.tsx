import { policyMetadata, PolicyView } from '@/views/PolicyView'

export const metadata = policyMetadata('en')

export default function PolicyPage() {
  return <PolicyView locale="en" />
}
