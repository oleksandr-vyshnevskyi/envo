import type { TeacherView } from '@/lib/data'

import styles from './Bust.module.css'
import { Photo } from './Photo'

type Props = {
  teacher: Pick<TeacherView, 'name' | 'cutout' | 'photo'>
  alt: string
  sizes: string
}

export const Bust = ({ teacher, alt, sizes }: Props) => {
  const picture = teacher.cutout ?? teacher.photo

  return (
    <span className={styles.frame} data-cutout={Boolean(teacher.cutout)}>
      {picture ? (
        <Photo
          picture={picture}
          alt={alt}
          sizes={sizes}
          position={teacher.cutout ? `${picture.position.split(' ')[0]} 0` : undefined}
          eager
        />
      ) : (
        <span className={styles.letter}>{teacher.name[0]}</span>
      )}
    </span>
  )
}
