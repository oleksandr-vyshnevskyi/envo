'use client'

import Link from 'next/link'
import { useState } from 'react'

import { Reveal } from '@/components/ui/Reveal'

import styles from './Goals.module.css'

type Goal = { name: string; text: string; teachers: string; price: string; href: string }

type Props = {
  title: string
  goals: Goal[]
  labels: { teachers: string; price: string; link: string }
}

export const Goals = ({ title, goals, labels }: Props) => {
  const [open, setOpen] = useState(0)

  return (
    <section aria-labelledby="cele" className={styles.section}>
      <h2 id="cele" className="title">
        {title}
      </h2>
      <div className={styles.list}>
        {goals.map((goal, index) => {
          const isOpen = index === open
          return (
            <div key={goal.name} className={styles.item}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`cel-${index}`}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  {goal.name}
                </button>
              </h3>
              <Reveal id={`cel-${index}`} isOpen={isOpen}>
                <div className={styles.panel}>
                  <p className={styles.text}>{goal.text}</p>
                  {goal.teachers && (
                    <p className={styles.fact}>
                      <span>{labels.teachers}</span>
                      <strong>{goal.teachers}</strong>
                    </p>
                  )}
                  {goal.price && (
                    <p className={styles.fact}>
                      <span>{labels.price}</span>
                      <strong>{goal.price}</strong>
                    </p>
                  )}
                  <Link href={goal.href} className="button button-light">
                    {labels.link}
                  </Link>
                </div>
              </Reveal>
            </div>
          )
        })}
      </div>
    </section>
  )
}
