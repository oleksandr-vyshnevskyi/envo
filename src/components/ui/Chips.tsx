import styles from './Chips.module.css'

type Props = {
  label: string
  items: { value: string; name: string }[]
  value: string
  onChange: (value: string) => void
}

export const Chips = ({ label, items, value, onChange }: Props) => (
  <div role="group" aria-label={label} className={styles.group}>
    {items.map((item) => (
      <button
        key={item.value}
        type="button"
        aria-pressed={item.value === value}
        className={styles.chip}
        onClick={() => onChange(item.value)}
      >
        {item.name}
      </button>
    ))}
  </div>
)
