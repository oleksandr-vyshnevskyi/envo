import { trialMetadata, TrialView } from '@/views/TrialView'

export const metadata = trialMetadata('uk')

export default function TrialPage() {
  return <TrialView locale="uk" />
}
