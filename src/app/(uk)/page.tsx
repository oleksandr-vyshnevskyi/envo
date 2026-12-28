import { homeMetadata, HomeView } from '@/views/HomeView'

export const metadata = homeMetadata('uk')

export default function HomePage() {
  return <HomeView locale="uk" />
}
