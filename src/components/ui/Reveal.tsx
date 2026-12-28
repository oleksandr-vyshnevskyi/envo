import type { ReactNode } from 'react'

import styles from './Reveal.module.css'

type Props = { id?: string; isOpen: boolean; children: ReactNode }

export const Reveal = ({ id, isOpen, children }: Props) => (
  <div id={id} className={styles.reveal} data-open={isOpen}>
    <div className={styles.inner}>{children}</div>
  </div>
)
