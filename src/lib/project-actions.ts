import { messages } from '../i18n'
import type { Locale } from '../i18n'
import type { LaunchOption, Project } from '../types'

const githubRepo = (project: Project) => {
  if (!project.repository.startsWith('https://github.com/')) return null
  return project.repository.replace('https://github.com/', '').replace(/\/$/, '')
}

export function getLaunchOptions(project: Project, locale: Locale = 'zh'): LaunchOption[] {
  const options: LaunchOption[] = []
  const repo = githubRepo(project)
  const labels = messages[locale].launchLabels

  if (repo) {
    options.push({
      id: 'codespaces',
      label: labels.codespaces.label,
      href: `https://codespaces.new/${repo}?quickstart=1`,
      description: labels.codespaces.description,
    })
  }

  if (repo && project.deployment.includes('web') && project.category !== 'assets') {
    options.push({
      id: 'vercel',
      label: labels.vercel.label,
      href: `https://vercel.com/new/clone?repository-url=${encodeURIComponent(project.repository)}`,
      description: labels.vercel.description,
    })
  }

  options.push({
    id: 'repository',
    label: project.category === 'assets' ? labels.repository.assetLabel : labels.repository.label,
    href: project.repository,
    description: labels.repository.description,
  })

  if (project.category === 'assets' || project.category === 'engines') {
    options.push({
      id: 'browser',
      label: labels.browser.label,
      href: project.homepage,
      description: labels.browser.description,
    })
  }

  return options
}

export function getAtlasDeployUrl() {
  return 'https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fthe-last-architects%2Fopen-game-atlas'
}
