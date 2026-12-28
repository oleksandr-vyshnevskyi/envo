import type { ReactNode } from 'react'

import { Photo } from '@/components/ui/Photo'
import { getCopy, type Locale } from '@/content'
import { getTeachers } from '@/lib/data'

import styles from './Methods.module.css'

const voice = [10, 22, 34, 18, 40, 26, 14, 32, 44, 24, 12, 28, 38, 20, 10, 24, 16]
const growth = [
  { level: 'A1', height: 16 },
  { level: 'A2', height: 30 },
  { level: 'B1', height: 45 },
  { level: 'B2', height: 61 },
  { level: 'C1', height: 80 },
]

type ItemProps = {
  title: string
  text: string
  tone: 'sky' | 'petrol' | 'ink' | 'blue'
  children: ReactNode
}

const Item = ({ title, text, tone, children }: ItemProps) => (
  <li>
    <div aria-hidden="true" className={styles.scene} data-tone={tone}>
      {children}
    </div>
    <h3>{title}</h3>
    <p className="muted">{text}</p>
  </li>
)

export const Methods = async ({ locale }: { locale: Locale }) => {
  const { about } = getCopy(locale)
  const { level, talk, online, program, living, calm, you } = about.methods
  const teachers = await getTeachers(locale)
  const partner = teachers.find(({ slug, photo }) => photo && slug !== about.founder)

  return (
    <section aria-labelledby="metody" className={styles.section}>
      <h2 id="metody" className="title">
        {about.methodTitle}
      </h2>
      <ul className={styles.grid}>
        <Item title={level.title} text={level.text} tone="sky">
          <div className={styles.growth}>
            {growth.map((item) => (
              <div key={item.level}>
                <div style={{ height: `${item.height}%` }} />
                <span>{item.level}</span>
              </div>
            ))}
          </div>
        </Item>
        <Item title={talk.title} text={talk.text} tone="petrol">
          <p lang="en" className={styles.message}>
            So, how was your day?
          </p>
          <div className={styles.voice}>
            {voice.map((height, index) => (
              <span key={index} style={{ height }} />
            ))}
          </div>
        </Item>
        <Item title={online.title} text={online.text} tone="ink">
          <div className={styles.call}>
            <div>
              {partner?.photo && <Photo picture={partner.photo} alt="" sizes="260px" />}
              <span>{partner?.name}</span>
            </div>
            <div>{you}</div>
          </div>
        </Item>
        <Item title={program.title} text={program.text} tone="sky">
          <div className={styles.bars}>
            {program.bars.map(({ name, amount, value }) => (
              <div key={name}>
                <p>
                  <span>{name}</span>
                  <span>{amount}</span>
                </p>
                <div>
                  <div style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Item>
        <Item title={living.title} text={living.text} tone="blue">
          <div lang="en" className={styles.phrase}>
            <p>How do you do?</p>
            <p>What have you been up to?</p>
          </div>
        </Item>
        <Item title={calm.title} text={calm.text} tone="petrol">
          <svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMid slice" className={styles.wave}>
            <path d="M-10 115L20 60 44 172 70 38 96 186 122 66 146 158 170 92C190 92 196 138 222 138S256 96 284 96 318 124 346 124 384 115 412 115" />
          </svg>
        </Item>
      </ul>
    </section>
  )
}
