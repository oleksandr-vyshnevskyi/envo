import { aboutMetadata, AboutView } from '@/views/AboutView'

export const metadata = aboutMetadata('uk')

export default function AboutPage() {
  return <AboutView locale="uk" />
}
