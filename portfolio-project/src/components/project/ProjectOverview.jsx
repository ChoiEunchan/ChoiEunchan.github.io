import { FaGithub } from 'react-icons/fa'
import SkillTags from './SkillTags'
import styles from './ProjectOverview.module.css'
export default function ProjectOverview({ page }) {
  return (
    <div className={styles.intro}>
      <div>
        <img
          src={'./assets/projects/' + page.group + '.webp'}
          alt={page.title + ' 프로젝트'}
        />
        <SkillTags skills={page.skills} />
        {page.githubUrl && (
          <a
            className={styles.github}
            href={page.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub aria-hidden="true" />
            GitHub
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
      <div>
        {page.subtitle && <p className={styles.summary}>{page.subtitle}</p>}
        {page.noteText && <p className={styles.detail}>{page.noteText}</p>}
        <h3>핵심 기능</h3>
        <ul>
          {page.features.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h3>팀 구성 : {page.team}</h3>
        <br />
        <h3>담당 역할 : {page.role}</h3>
        <ul>
          {page.roles.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
