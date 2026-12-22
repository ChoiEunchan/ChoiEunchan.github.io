import styles from './ProjectERD.module.css'
export default function ProjectERD({ entities }) {
  return (
    <div className={styles.entities}>
      {entities.map(([name, fields]) => (
        <div key={name}>
          <h3>{name}</h3>
          {fields.map((v) => (
            <code key={v}>{v}</code>
          ))}
        </div>
      ))}
    </div>
  )
}
