'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { useCopy } from '@/components/CopyProvider'
import { Logo } from '@/components/ui/Logo'

import styles from './Header.module.css'
import { LanguageSwitch } from './LanguageSwitch'

const watchScroll = (notify: () => void) => {
  window.addEventListener('scroll', notify, { passive: true })
  return () => window.removeEventListener('scroll', notify)
}
const hasScrolled = () => window.scrollY > 16
const hasScrolledOnServer = () => false

export const Header = () => {
  const { copy, routes } = useCopy()
  const { nav, site } = copy
  const links = [
    { href: routes.courses, name: nav.courses },
    { href: routes.teachers, name: nav.teachers },
    { href: routes.about, name: nav.about },
    { href: routes.reviews, name: nav.reviews },
    { href: routes.trial, name: nav.trial, className: styles.trial },
  ]
  const pathname = usePathname()
  const [openOn, setOpenOn] = useState<string | null>(null)
  const isScrolled = useSyncExternalStore(watchScroll, hasScrolled, hasScrolledOnServer)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const isOpen = openOn === pathname

  useEffect(() => {
    if (!isOpen) return

    const root = document.documentElement
    const background = document.querySelectorAll<HTMLElement>('main, body > footer')
    const wide = window.matchMedia('(min-width: 1040px)')
    const close = () => setOpenOn(null)
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      close()
      toggleRef.current?.focus()
    }

    root.style.overflow = 'hidden'
    background.forEach((element) => (element.inert = true))
    document.addEventListener('keydown', closeOnEscape)
    wide.addEventListener('change', close)
    return () => {
      root.style.overflow = ''
      background.forEach((element) => (element.inert = false))
      document.removeEventListener('keydown', closeOnEscape)
      wide.removeEventListener('change', close)
    }
  }, [isOpen])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className={styles.header} data-scrolled={isScrolled} data-open={isOpen}>
      <Link
        href={routes.home}
        aria-label={site.home}
        className={styles.logo}
        onClick={() => setOpenOn(null)}
      >
        <Logo size={64} />
        <span>
          English
          <br />
          Academy
        </span>
      </Link>
      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        aria-label={isOpen ? nav.close : nav.open}
        aria-expanded={isOpen}
        aria-controls="menu"
        onClick={() => setOpenOn(isOpen ? null : pathname)}
      >
        <span className={styles.bars} />
      </button>
      <nav id="menu" aria-label={nav.main} className={styles.nav}>
        {links.map(({ href, name, className }) => (
          <Link
            key={href}
            href={href}
            className={className}
            aria-current={isActive(href) ? 'page' : undefined}
            onClick={() => setOpenOn(null)}
          >
            {name}
          </Link>
        ))}
        <LanguageSwitch />
      </nav>
    </header>
  )
}
