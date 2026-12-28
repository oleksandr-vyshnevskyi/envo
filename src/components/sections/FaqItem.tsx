'use client'

import { useId, useState } from 'react'

import { Reveal } from '@/components/ui/Reveal'

import styles from './Faq.module.css'

type Props = { question: string; answer: string }

export const FaqItem = ({ question, answer }: Props) => {
  const id = useId()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={styles.item}>
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={() => setIsOpen(!isOpen)}
        >
          {question}
        </button>
      </h3>
      <Reveal id={id} isOpen={isOpen}>
        <p className={styles.answer}>{answer}</p>
      </Reveal>
    </div>
  )
}
