import styles from './ProjectNavigation.module.css'
import { projects } from '../../data/projects'
export default function ProjectNavigation({ active, onNavigate }) {
  return (
    <nav className={styles.projects} aria-label="프로젝트">
      {projects.map(({ id, name, pages }) => (
        <button
          key={id}
          aria-current={active === id}
          onClick={() => onNavigate(pages[0].id)}
        >
          {name}
        </button>
      ))}
    </nav>
  )
}
