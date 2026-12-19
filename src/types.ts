export type CategoryId = 'engines' | 'tools' | 'assets' | 'worlds' | 'infra' | 'ai'
export type CatalogSectionId = 'all' | CategoryId | 'creators' | 'skills'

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
  creatorIds?: string[]
}

export type CreatorLink = {
  label: string
  href: string
}

export type CreatorWork = {
  name: string
  kind: 'project' | 'game' | 'showcase'
  url: string
  projectIds?: string[]
  note?: string
}

export type Creator = {
  id: string
  name: string
  mark: string
  type: 'person' | 'team' | 'foundation'
  bio: string
  accent: string
  links: CreatorLink[]
  projectIds: string[]
  works: CreatorWork[]
}

export type Skill = {
  id: string
  name: string
  mark: string
  description: string
  accent: string
  tools: string[]
  projectIds: string[]
  creatorIds?: string[]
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
  creatorIds?: string[]
  skillIds?: string[]
  featured?: boolean
  cover?: string
  coverSource?: string
  launches?: LaunchOption[]
  showcases?: ProjectShowcase[]
}
