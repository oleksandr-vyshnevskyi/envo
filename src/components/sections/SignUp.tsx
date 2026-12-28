import Image from 'next/image'

import { getCopy, type Locale } from '@/content'
import type { Course } from '@/lib/courses'
import { getSettings } from '@/lib/data'

import { LeadForm } from './LeadForm'
import styles from './SignUp.module.css'

type Props = {
  locale: Locale
  course?: Course
  isHero?: boolean
}

export const SignUp = async ({ locale, course, isHero = false }: Props) => {
  const { signUp, trial, actions } = getCopy(locale)
  const { telegram } = await getSettings()
  const { title, lead } = isHero ? trial : signUp
  const Title = isHero ? 'h1' : 'h2'

  return (
    <section
      id="signup"
      aria-labelledby="signup-title"
      className={styles.section}
      data-size={isHero ? 'hero' : 'section'}
    >
      <Image
        src={isHero ? '/images/lekcja-probna.jpg' : '/images/zapis.jpg'}
        alt=""
        fill
        preload={isHero}
        sizes="100vw"
        className={styles.photo}
      />
      <div className={styles.inner}>
        <div className={styles.text}>
          <Title id="signup-title" className={styles.title}>
            {title}
          </Title>
          <p className={styles.lead}>{lead}</p>
          <p className={styles.chat}>
            {signUp.chat}{' '}
            <a href={telegram} data-umami-event="Telegram">
              {actions.telegram}
            </a>
          </p>
        </div>
        <LeadForm telegram={telegram} course={course} />
      </div>
    </section>
  )
}
