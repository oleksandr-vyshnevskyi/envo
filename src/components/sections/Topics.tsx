import styles from './Topics.module.css'

type Props = { title: string; topics: { title: string; text: string }[] }

export const Topics = ({ title, topics }: Props) => (
  <section aria-labelledby="tematy" className={styles.section}>
    <h2 id="tematy" className="title">
      {title}
    </h2>
    <ul>
      {topics.map((topic) => (
        <li key={topic.title}>
          <h3>{topic.title}</h3>
          <p className="muted">{topic.text}</p>
        </li>
      ))}
    </ul>
  </section>
)
