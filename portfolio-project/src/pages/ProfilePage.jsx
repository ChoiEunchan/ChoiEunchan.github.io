import Portrait from '../components/layout/Portrait'
import styles from './ProfilePage.module.css'
import { profile } from '../data/profile'
export default function ProfilePage() {
  const { name, role, tagline, email } = profile
  return (
    <article className={styles.profile}>
      <div>
        <strong>{role}</strong>
        <h1>{name}</h1>
        <p>
          {tagline[0]}
          <br />
          {tagline[1]}
        </p>
        <a href={'mailto:' + email}>
          <svg
            width="20"
            height="18"
            viewBox="0 0 24 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect x="1" y="2" width="22" height="16" rx="3" />
            <path d="m2 4 10 8 10-8" />
          </svg>
          {email}
        </a>
      </div>
      <Portrait page="profile" />
    </article>
  )
}
