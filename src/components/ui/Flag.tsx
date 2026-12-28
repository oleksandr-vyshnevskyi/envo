import type { ReactNode } from 'react'

import type { Locale } from '@/content/locales'

const shapes: Record<Locale, ReactNode> = {
  pl: (
    <>
      <path fill="#fff" d="M0 0h24v8H0z" />
      <path fill="#dc143c" d="M0 8h24v8H0z" />
    </>
  ),
  uk: (
    <>
      <path fill="#0057b7" d="M0 0h24v8H0z" />
      <path fill="#ffd700" d="M0 8h24v8H0z" />
    </>
  ),
  en: (
    <>
      <path fill="#012169" d="M0 0h24v16H0z" />
      <path stroke="#fff" strokeWidth="3.2" d="M0 0l24 16M24 0L0 16" />
      <path stroke="#c8102e" strokeWidth="1.2" d="M0 0l24 16M24 0L0 16" />
      <path stroke="#fff" strokeWidth="5.2" d="M12 0v16M0 8h24" />
      <path stroke="#c8102e" strokeWidth="3" d="M12 0v16M0 8h24" />
    </>
  ),
}

export const Flag = ({ locale }: { locale: Locale }) => (
  <svg aria-hidden="true" viewBox="0 0 24 16" width="24" height="16">
    {shapes[locale]}
  </svg>
)
