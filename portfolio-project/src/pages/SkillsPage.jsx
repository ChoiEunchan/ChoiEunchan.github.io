import styles from './SkillsPage.module.css'
import { stack } from '../data/skills'
import SkillCard from '../components/skills/SkillCard'
export default function SkillsPage() {
  return (
    <section>
      <h2>기술 스택</h2>
      <div className={styles.skills}>
        {stack.map(([category, ...tools]) => (
          <SkillCard key={category} category={category} tools={tools} />
        ))}
      </div>
    </section>
  )
}
