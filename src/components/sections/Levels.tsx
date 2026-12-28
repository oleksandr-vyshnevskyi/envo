'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import { useCopy } from '@/components/CopyProvider'
import { levelMedia } from '@/content/media'
import { useEntrance } from '@/lib/useEntrance'

import styles from './Levels.module.css'

const AUTOPLAY_LAST = 2
const AUTOPLAY_DELAY = 2600

export const Levels = () => {
  const { copy, routes } = useCopy()
  const { levels, actions } = copy
  const stageRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const [isTouched, setIsTouched] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const detailsRef = useRef<HTMLDivElement>(null)
  const level = levels.items[current]
  useEntrance(detailsRef, current)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      threshold: 0.6,
    })
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible || isTouched || current >= AUTOPLAY_LAST) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setTimeout(() => setCurrent(current + 1), AUTOPLAY_DELAY)
    return () => window.clearTimeout(timer)
  }, [isVisible, isTouched, current])

  const pick = (index: number) => {
    setIsTouched(true)
    setCurrent(index)
  }

  return (
    <section aria-labelledby="poziomy" className={styles.section}>
      <div className="section-head">
        <h2 id="poziomy" className={`title ${styles.title}`}>
          {levels.title}
        </h2>
        <p className="muted narrow">{levels.lead}</p>
      </div>
      <div ref={stageRef} className={styles.stage}>
        {levels.items.map((item, index) => (
          <Image
            key={item.id}
            src={levelMedia[index].image}
            alt=""
            fill
            sizes="100vw"
            className={styles.photo}
            style={{ objectPosition: levelMedia[index].position }}
            data-on={index === current}
          />
        ))}
        <div aria-live={isTouched ? 'polite' : 'off'} className={styles.subtitles}>
          <p key={level.id} lang="en" className={styles.english}>
            {levelMedia[current].english}
          </p>
          <p lang={levels.subtitleLang} className={styles.polish}>
            {level.subtitle.split(' ').map((word, index) => (
              <span key={`${level.id}-${index}`} data-hidden={level.hidden.includes(index)}>
                {word}{' '}
              </span>
            ))}
          </p>
        </div>
        <div role="group" aria-label={levels.group} className={styles.controls}>
          {levels.items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={index === current}
              data-passed={index <= current}
              onClick={() => pick(index)}
            >
              {item.id}
            </button>
          ))}
        </div>
      </div>
      <div ref={detailsRef} aria-live={isTouched ? 'polite' : 'off'} className={styles.details}>
        <div className={styles.skills}>
          <h3>
            {level.id}: {levels.skills}
          </h3>
          <ul>
            {level.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{levels.work}</h3>
          <p className="muted">{level.work}</p>
        </div>
        <div>
          <h3>{levels.choice}</h3>
          <p className="muted">{level.choice}</p>
          <a href={routes.form} className="button">
            {actions.bookShort}
          </a>
        </div>
      </div>
    </section>
  )
}
