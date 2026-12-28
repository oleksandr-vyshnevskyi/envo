import Image from 'next/image'
import Link from 'next/link'

import { getCopy, type Locale } from '@/content'
import { getRoutes } from '@/lib/routes'

import styles from './Message.module.css'

export const NotFoundView = ({ locale }: { locale: Locale }) => {
  const { notFound: copy, nav } = getCopy(locale)
  const routes = getRoutes(locale)

  return (
    <section className={styles.section}>
      <Image src="/images/404.jpg" alt={copy.photo} fill sizes="100vw" className={styles.photo} />
      <div className={styles.content}>
        <h1>{copy.title}</h1>
        <p>{copy.text}</p>
        <div className={styles.links}>
          <Link href={routes.home} className="button button-main">
            {copy.home}
          </Link>
          <Link href={routes.courses} className="button button-outline">
            {nav.courses}
          </Link>
        </div>
      </div>
    </section>
  )
}
