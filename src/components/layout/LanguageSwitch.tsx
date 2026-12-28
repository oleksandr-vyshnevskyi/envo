'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { useCopy } from '@/components/CopyProvider'
import { Flag } from '@/components/ui/Flag'
import { localeNames, locales } from '@/content/locales'
import { translatePath } from '@/lib/routes'

import styles from './LanguageSwitch.module.css'

export const LanguageSwitch = () => {
  const { locale, copy } = useCopy()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      buttonRef.current?.focus()
    }
    const closeOutside = (event: Event) => {
      if (!boxRef.current?.contains(event.target as Node)) setIsOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [isOpen])

  return (
    <div ref={boxRef} className={styles.box}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.button}
        aria-label={`${copy.nav.language}: ${localeNames[locale].full}`}
        aria-expanded={isOpen}
        aria-controls="languages"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Flag locale={locale} />
        <svg aria-hidden="true" viewBox="0 0 12 8" width="12" height="8" className={styles.arrow}>
          <path d="M1 1.5l5 5 5-5" />
        </svg>
      </button>
      <ul id="languages" aria-label={copy.nav.language} className={styles.list} data-open={isOpen}>
        {locales.map((item) => (
          <li key={item}>
            <a
              href={translatePath(pathname, locale, item)}
              hrefLang={item}
              lang={item}
              aria-current={item === locale ? 'true' : undefined}
            >
              <Flag locale={item} />
              {localeNames[item].full}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
