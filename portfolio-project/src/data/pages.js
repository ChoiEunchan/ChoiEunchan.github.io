import { projects } from './projects'

export const sections = [
  { type: 'profile', id: 'profile', label: 'Profile' },
  { type: 'career', id: 'career', label: 'Career' },
  { type: 'skills', id: 'skills-2', label: 'Skills' },
  { type: 'projects', id: 'projects', label: 'Projects' },
]

const projectPages = projects.flatMap((project) =>
  project.pages.map((page) => ({
    ...page,
    type: 'project',
    section: 'projects',
    group: project.id,
    skills: project.skills,
    githubUrl: project['GitHub URL']?.trim(),
  })),
)
export const pages = [...sections, ...projectPages]
