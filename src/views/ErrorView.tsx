'use client'

import { useEffect } from 'react'

import { useCopy } from '@/components/CopyProvider'

import styles from './Message.module.css'

export type ErrorProps = { error: Error & { digest?: string }; reset: () => void }

export const ErrorView = ({ error, reset }: ErrorProps) => {
  const { error: copy } = useCopy().copy

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <h1>{copy.title}</h1>
        <p>{copy.text}</p>
        <div className={styles.links}>
          <button type="button" className={`button button-main ${styles.retry}`} onClick={reset}>
            {copy.retry}
          </button>
        </div>
      </div>
    </section>
  )
}
