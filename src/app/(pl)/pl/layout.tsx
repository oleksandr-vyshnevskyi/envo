import type { ReactNode } from 'react'

import { SiteLayout, siteMetadata, siteViewport } from '@/views/SiteLayout'

export const metadata = siteMetadata('pl')

export const viewport = siteViewport

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="pl">{children}</SiteLayout>
}
