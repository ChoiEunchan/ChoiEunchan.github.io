import PageTransition from './components/layout/PageTransition'
import ProfilePage from './pages/ProfilePage'
import CareerPage from './pages/CareerPage'
import SkillsPage from './pages/SkillsPage'
import ProjectListPage from './pages/ProjectListPage'
import ProjectPage from './pages/ProjectPage'
import MainNavigation from './components/layout/MainNavigation'
import ProjectNavigation from './components/layout/ProjectNavigation'
import usePageNavigation from './hooks/usePageNavigation'
import styles from './App.module.css'

const views = {
  profile: ProfilePage,
  career: CareerPage,
  skills: SkillsPage,
  projects: ProjectListPage,
  project: ProjectPage,
}

export default function App() {
  const { page, index, total, goToPage, nextPage, prevPage, contentProps } =
    usePageNavigation()
  const View = views[page.type]
  return (
    <div className={styles.app}>
      <header>
        <MainNavigation active={page.section ?? page.type} onNavigate={goToPage} />
        {page.type === 'project' && (
          <ProjectNavigation active={page.group} onNavigate={goToPage} />
        )}
      </header>
      <PageTransition index={index} contentProps={contentProps}>
        <View page={page} />
      </PageTransition>
    </div>
  )
}
