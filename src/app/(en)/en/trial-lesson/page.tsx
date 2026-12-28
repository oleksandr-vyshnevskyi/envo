import { trialMetadata, TrialView } from '@/views/TrialView'

export const metadata = trialMetadata('en')

export default function TrialPage() {
  return <TrialView locale="en" />
}
