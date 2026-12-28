'use client'

import { useCopy } from '@/components/CopyProvider'

const star = 'M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z'

export const Stars = ({ width = 117 }: { width?: number }) => {
  const { copy } = useCopy()

  return (
    <svg
      role="img"
      aria-label={copy.reviews.stars}
      viewBox="0 0 128 24"
      width={width}
      height={Math.round((width * 24) / 128)}
      className="stars"
    >
      {[0, 26, 52, 78, 104].map((x) => (
        <path key={x} transform={`translate(${x} 0)`} d={star} />
      ))}
    </svg>
  )
}
