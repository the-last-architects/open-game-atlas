export type CategoryId = 'engines' | 'tools' | 'assets' | 'worlds' | 'infra' | 'ai'

export type LaunchOption = {
  id: 'codespaces' | 'vercel' | 'browser' | 'repository'
  label: string
  href: string
  description: string
}

export type ProjectShowcase = {
  name: string
  kind: 'game' | 'demo' | 'showcase'
  url: string
  note?: string
  stack?: string[]
}

export type Project = {
  id: string
  name: string
  mark: string
  tagline: string
  description: string
  category: CategoryId
  categoryLabel: string
  accent: string
  status: 'active' | 'rising' | 'experimental'
  license: string
  stars: string
  updated: string
  repository: string
  docs: string
  homepage: string
  tags: string[]
  technologies: string[]
  platforms: string[]
  setup: string
  highlights: string[]
  useCases: string[]
  deployment: string[]
  featured?: boolean
  cover?: string
  coverSource?: string
  launches?: LaunchOption[]
  showcases?: ProjectShowcase[]
}
