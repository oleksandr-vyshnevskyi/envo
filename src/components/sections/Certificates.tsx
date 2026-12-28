'use client'

import { useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react'

import { useCopy } from '@/components/CopyProvider'
import { Photo } from '@/components/ui/Photo'
import type { Picture } from '@/lib/data'
import { useEntrance } from '@/lib/useEntrance'

import styles from './Certificates.module.css'

type Props = { items: { title: string; picture: Picture }[] }

export const Certificates = ({ items }: Props) => {
  const copy = useCopy().copy.certificates
  const dialog = useRef<HTMLDialogElement>(null)
  const startX = useRef(0)
  const viewRef = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const active = items[index]

  useEntrance(viewRef, index, { x: direction * 40, y: 0, step: 0 })

  const open = (next: number) => {
    setDirection(0)
    setIndex(next)
    dialog.current?.showModal()
  }

  const move = (step: number) => {
    setDirection(step)
    setIndex((index + step + items.length) % items.length)
  }

  const handleKey = ({ key }: KeyboardEvent) => {
    if (items.length < 2) return
    if (key === 'ArrowLeft') move(-1)
    if (key === 'ArrowRight') move(1)
  }

  const handleDown = ({ clientX }: PointerEvent) => {
    startX.current = clientX
  }

  const handleUp = ({ clientX, pointerType }: PointerEvent) => {
    const distance = clientX - startX.current
    if (pointerType === 'mouse' || items.length < 2 || Math.abs(distance) < 50) return
    move(distance > 0 ? -1 : 1)
  }

  const handleClick = ({ target }: MouseEvent) => {
    if (target instanceof Element && !target.closest('button, img, figcaption')) {
      dialog.current?.close()
    }
  }

  return (
    <section aria-labelledby="certyfikaty" className={styles.section}>
      <h2 id="certyfikaty" className="title">
        {copy.title}
      </h2>
      <ul className={styles.list}>
        {items.map(({ title, picture }, position) => (
          <li key={title}>
            <button
              type="button"
              aria-label={`${copy.open}: ${title}`}
              onClick={() => open(position)}
            >
              <span className={styles.frame}>
                <Photo
                  picture={picture}
                  alt=""
                  sizes="(max-width: 599px) 46vw, (max-width: 1039px) 30vw, 22vw"
                />
              </span>
              <span lang="en" className={styles.name}>
                {title}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label={active.title}
        className={styles.dialog}
        onKeyDown={handleKey}
        onPointerDown={handleDown}
        onPointerUp={handleUp}
        onClick={handleClick}
      >
        <button
          type="button"
          aria-label={copy.close}
          className={styles.close}
          onClick={() => dialog.current?.close()}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
        {items.length > 1 && (
          <>
            <button
              type="button"
              aria-label={copy.previous}
              className={styles.previous}
              onClick={() => move(-1)}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28">
                <path d="M15 4l-8 8 8 8" />
              </svg>
            </button>
            <button
              type="button"
              aria-label={copy.next}
              className={styles.next}
              onClick={() => move(1)}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28">
                <path d="M9 4l8 8-8 8" />
              </svg>
            </button>
          </>
        )}
        <figure ref={viewRef} className={styles.view}>
          <Photo key={active.title} picture={active.picture} alt={active.title} sizes="94vw" />
          <figcaption aria-live="polite">
            <span lang="en">{active.title}</span>
            {items.length > 1 && (
              <span className={styles.count}>
                {index + 1} / {items.length}
              </span>
            )}
          </figcaption>
        </figure>
      </dialog>
    </section>
  )
}
