import type { ReactNode } from 'react'

import { SiteLayout, siteMetadata, siteViewport } from '@/views/SiteLayout'

export const metadata = siteMetadata('uk')

export const viewport = siteViewport

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="uk">{children}</SiteLayout>
}
