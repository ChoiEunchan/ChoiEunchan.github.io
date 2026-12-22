import styles from './SkillCard.module.css'
import SkillIcon from './SkillIcon'
export default function SkillCard({ category, tools }) {
  return (
    <div className={styles.card}>
      <h3>{category}</h3>
      <ul>
        {tools.map(([name, ...icons]) => (
          <SkillIcon key={name} name={name} icons={icons} />
        ))}
      </ul>
    </div>
  )
}
