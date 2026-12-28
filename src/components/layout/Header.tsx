'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { useCopy } from '@/components/CopyProvider'
import { Logo } from '@/components/ui/Logo'

import styles from './Header.module.css'
import { LanguageSwitch } from './LanguageSwitch'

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
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const isOpen = openOn === pathname

  useEffect(() => {
    if (!isOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpenOn(null)
      toggleRef.current?.focus()
    }
    const closeOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenOn(null)
    }

    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [isOpen])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header ref={headerRef} className={styles.header}>
      <Link href={routes.home} aria-label={site.home} className={styles.logo}>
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
        aria-expanded={isOpen}
        aria-controls="menu"
        onClick={() => setOpenOn(isOpen ? null : pathname)}
      >
        {isOpen ? nav.close : nav.open}
      </button>
      <nav id="menu" aria-label={nav.main} className={styles.nav} data-open={isOpen}>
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
