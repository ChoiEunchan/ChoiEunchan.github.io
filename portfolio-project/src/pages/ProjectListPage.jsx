import { projects } from '../data/projects'
import styles from './ProjectListPage.module.css'

export default function ProjectListPage() {
  return (
    <section className={styles.overview}>
      <h2>주요 프로젝트</h2>
      <ol className={styles.list}>
        {projects.map(({ id, name, pages }) => (
          <li key={id}>
            <a href={`#${pages[0].id}`}>
              <strong>{name}</strong>
              <span className={styles.summary}>{pages[0].subtitle}</span>
              <span className={styles.arrow} aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}
