import styles from './ProjectFlow.module.css'
export default function ProjectFlow({ items }) {
  return (
    <ol className={styles.steps}>
      {items.map(([title, detail]) => (
        <li key={title}>
          <b>{title}</b>
          {detail}
        </li>
      ))}
    </ol>
  )
}
