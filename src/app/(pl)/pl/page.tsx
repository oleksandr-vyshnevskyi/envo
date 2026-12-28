import { homeMetadata, HomeView } from '@/views/HomeView'

export const metadata = homeMetadata('pl')

export default function HomePage() {
  return <HomeView locale="pl" />
}
