import styles from './ProjectTable.module.css'
export default function ProjectTable({ rows }) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          {rows[0].map((v) => (
            <th key={v}>{v}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.slice(1).map((row, i) => (
          <tr key={i}>
            {row.map((v, j) => (
              <td key={j}>{v}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
