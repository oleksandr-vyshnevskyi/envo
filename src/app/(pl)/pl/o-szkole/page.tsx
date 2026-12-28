import { aboutMetadata, AboutView } from '@/views/AboutView'

export const metadata = aboutMetadata('pl')

export default function AboutPage() {
  return <AboutView locale="pl" />
}
