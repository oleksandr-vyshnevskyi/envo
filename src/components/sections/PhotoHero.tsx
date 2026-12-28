import Image from 'next/image'
import type { CSSProperties } from 'react'

import { getCopy, type Locale } from '@/content'
import { getRoutes } from '@/lib/routes'

import styles from './PhotoHero.module.css'

type Props = {
  locale: Locale
  title: string
  lead: string
  image: string
  alt?: string
  position?: string
  positionNarrow?: string
  hasButton?: boolean
  size?: 'home' | 'page'
}

export const PhotoHero = ({
  locale,
  title,
  lead,
  image,
  alt = '',
  position = '50% 50%',
  positionNarrow = position,
  hasButton = true,
  size = 'page',
}: Props) => (
  <section className={styles.hero} data-size={size}>
    <div className={styles.media} data-parallax="12">
      <Image
        src={image}
        alt={alt}
        fill
        preload
        sizes="(max-width: 600px) 110vw, 100vw"
        className={styles.photo}
        style={{ '--position': position, '--position-narrow': positionNarrow } as CSSProperties}
      />
    </div>
    <div className={styles.content}>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.row}>
        <p className={styles.lead}>{lead}</p>
        {hasButton && (
          <a href={getRoutes(locale).form} className="button button-main">
            {getCopy(locale).actions.book}
          </a>
        )}
      </div>
    </div>
  </section>
)
