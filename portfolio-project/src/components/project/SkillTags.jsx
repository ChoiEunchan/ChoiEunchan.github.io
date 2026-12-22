import styles from './SkillTags.module.css'

export default function SkillTags({ skills }) {
  if (!skills?.length) return null
  return (
    <ul className={styles.tags} aria-label="사용 기술">
      {skills.map((skill) => (
        <li key={skill}>{skill}</li>
      ))}
    </ul>
  )
}
