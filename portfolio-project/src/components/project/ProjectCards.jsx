import styles from './ProjectCards.module.css'
export default function ProjectCards({ cards, columns }) {
  return (
    <dl className={columns ? styles.columns : styles.rows}>
      {cards.map(([label, body]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{body}</dd>
        </div>
      ))}
    </dl>
  )
}
