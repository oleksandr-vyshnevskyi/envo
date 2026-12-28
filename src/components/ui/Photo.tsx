import type { Picture } from '@/lib/data'

type Props = {
  picture: Picture
  sizes: string
  alt?: string
  className?: string
  position?: string
  eager?: boolean
}

export const Photo = ({ picture, sizes, alt, className, position, eager }: Props) => (
  <img
    src={picture.src}
    srcSet={picture.srcSet}
    sizes={sizes}
    width={picture.width}
    height={picture.height}
    alt={alt ?? picture.alt}
    className={className}
    style={{ objectPosition: position ?? picture.position }}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : 'auto'}
    decoding="async"
  />
)
