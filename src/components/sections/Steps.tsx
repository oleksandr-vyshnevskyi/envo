'use client'

import Image from 'next/image'
import { useState } from 'react'

import styles from './Steps.module.css'

type Step = { title: string; text: string; image: string; position: string }

type Props = { title: string; steps: Step[]; tone: 'light' | 'petrol' }

export const Steps = ({ title, steps, tone }: Props) => {
  const [current, setCurrent] = useState(0)

  return (
    <section aria-labelledby="kroki" className={styles.section} data-tone={tone}>
      <h2 id="kroki" className="title">
        {title}
      </h2>
      <div className={styles.row}>
        {steps.map((step, index) => {
          const isOpen = index === current
          return (
            <button
              key={step.title}
              type="button"
              aria-expanded={isOpen}
              className={styles.step}
              onClick={() => setCurrent(index)}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setCurrent(index)
              }}
            >
              <Image
                src={step.image}
                alt=""
                fill
                sizes="(max-width: 1039px) 92vw, 50vw"
                className={styles.photo}
                style={{ objectPosition: step.position }}
              />
              <span aria-hidden="true" className={styles.number}>
                {index + 1}
              </span>
              <span className={styles.caption}>
                <span className={styles.name}>{step.title}</span>
                {isOpen && <span className={styles.text}>{step.text}</span>}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
