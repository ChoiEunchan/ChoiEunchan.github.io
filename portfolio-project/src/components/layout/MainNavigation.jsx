import styles from './MainNavigation.module.css'
import { sections } from '../../data/pages'
export default function MainNavigation({ active, onNavigate }) {
  return (
    <nav className={styles.navigation} aria-label="섹션">
      {sections.map(({ type, id, label }) => (
        <button
          key={type}
          aria-current={active === type}
          onClick={() => onNavigate(id)}
        >
          {label}
        </button>
      ))}
    </nav>
  )
}
