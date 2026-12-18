import type { LaunchOption, Project } from '../types'

const githubRepo = (project: Project) => {
  if (!project.repository.startsWith('https://github.com/')) return null
  return project.repository.replace('https://github.com/', '').replace(/\/$/, '')
}

export function getLaunchOptions(project: Project): LaunchOption[] {
  const options: LaunchOption[] = []
  const repo = githubRepo(project)

  if (repo) {
    options.push({
      id: 'codespaces',
      label: 'Codespaces',
      href: `https://codespaces.new/${repo}?quickstart=1`,
      description: '在浏览器中打开开发环境',
    })
  }

  if (repo && project.deployment.includes('web') && project.category !== 'assets') {
    options.push({
      id: 'vercel',
      label: 'Deploy to Vercel',
      href: `https://vercel.com/new/clone?repository-url=${encodeURIComponent(project.repository)}`,
      description: '直接部署一个 Web 预览',
    })
  }

  options.push({
    id: 'repository',
    label: project.category === 'assets' ? '打开资源库' : '打开源码',
    href: project.repository,
    description: '查看项目与版本信息',
  })

  if (project.category === 'assets' || project.category === 'engines') {
    options.push({
      id: 'browser',
      label: '项目主页',
      href: project.homepage,
      description: '查看在线预览与下载入口',
    })
  }

  return options
}

export function getAtlasDeployUrl() {
  return 'https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fthe-last-architects%2Fopen-game-atlas'
}
