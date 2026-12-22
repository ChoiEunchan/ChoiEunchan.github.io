import ProjectTitle from '../components/project/ProjectTitle'
import styles from './ProjectPage.module.css'
import ProjectOverview from '../components/project/ProjectOverview'
import ProjectFlow from '../components/project/ProjectFlow'
import ProjectTable from '../components/project/ProjectTable'
import ProjectMetrics from '../components/project/ProjectMetrics'
import ProjectCards from '../components/project/ProjectCards'
import ProjectERD from '../components/project/ProjectERD'
export default function ProjectPage({ page }) {
  return (
    <section>
      {page.features ? (
        <ProjectTitle title={page.title} />
      ) : (
        <>
          <h2>{page.title}</h2>
          {page.subtitle && <p className={styles.subtitle}>{page.subtitle}</p>}
        </>
      )}
      <div className="panel">
        {page.features && <ProjectOverview page={page} />}
        {page.caption && <h3>{page.caption}</h3>}
        {page.regions && (
          <div className={styles.regions}>
            {page.regions.map((v) => (
              <div key={v}>{v}</div>
            ))}
          </div>
        )}
        {page.flows?.map(([label, items]) => (
          <div key={label}>
            <h3>{label}</h3>
            <ProjectFlow items={items.map((v) => [v])} />
          </div>
        ))}
        {page.steps && <ProjectFlow items={page.steps} />}
        {page.table && <ProjectTable rows={page.table} />}
        {page.metrics && <ProjectMetrics metrics={page.metrics} />}
        {page.note && <div className={styles.note}>{page.note}</div>}
        {page.cards && (
          <ProjectCards
            cards={page.cards}
            columns={Boolean(page.steps) && page.cards.length > 1}
          />
        )}
        {page.entities && <ProjectERD entities={page.entities} />}
      </div>
    </section>
  )
}
