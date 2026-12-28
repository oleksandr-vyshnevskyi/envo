export const Logo = ({ size }: { size: number }) => (
  <svg
    aria-hidden="true"
    viewBox="0 2 102 102"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="12"
  >
    <path d="M8 26H44A18 18 0 1 0 38.7 38.7" />
    <path d="M62 50V2M62 25A17 17 0 0 1 96 25V50" />
    <path d="M0 56H14L26 87L38 56H52L32.5 104H19.5Z" fill="currentColor" stroke="none" />
    <circle cx="78" cy="80" r="18" />
  </svg>
)
