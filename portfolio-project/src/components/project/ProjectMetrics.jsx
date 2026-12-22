import styles from './ProjectMetrics.module.css'
export default function ProjectMetrics({ metrics }) {
  return (
    <div className={styles.metrics}>
      {metrics.map(([label, value]) => (
        <div key={label}>
          {label}
          <b>{value}</b>
        </div>
      ))}
    </div>
  )
}
