import Portrait from '../components/layout/Portrait'
import styles from './CareerPage.module.css'
import { timeline, awards } from '../data/career'
export default function CareerPage() {
  return (
    <section className={styles.layout} aria-label="Career">
      <Portrait page="career" />
      <div className={`panel ${styles.career}`}>
        <div>
          <h3>생년월일 : 1999.10.02</h3>
          <h3>연혁</h3>
          <ol>
            {timeline.map(({ period, description }) => (
              <li key={period}>
                <time>{period}</time>
                {description}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3>수상 내역</h3>
          {awards.map(({ prize, event }) => (
            <p key={event}>
              <b>{prize}</b>
              {event}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
