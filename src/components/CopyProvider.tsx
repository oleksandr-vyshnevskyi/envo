'use client'

import { createContext, useContext, useMemo, type ReactNode } from 'react'

import type { Copy, Locale } from '@/content'
import { getRoutes } from '@/lib/routes'

export type ClientCopy = Pick<
  Copy,
  | 'site'
  | 'nav'
  | 'actions'
  | 'levels'
  | 'cast'
  | 'score'
  | 'reviews'
  | 'picker'
  | 'teachers'
  | 'certificates'
  | 'form'
  | 'error'
>

type Value = { locale: Locale; copy: ClientCopy; routes: ReturnType<typeof getRoutes> }

const CopyContext = createContext<Value | null>(null)

type Props = { locale: Locale; copy: ClientCopy; children: ReactNode }

export const CopyProvider = ({ locale, copy, children }: Props) => {
  const value = useMemo(() => ({ locale, copy, routes: getRoutes(locale) }), [locale, copy])
  return <CopyContext.Provider value={value}>{children}</CopyContext.Provider>
}

export const useCopy = () => {
  const value = useContext(CopyContext)
  if (!value) throw new Error('CopyProvider is missing')
  return value
}
