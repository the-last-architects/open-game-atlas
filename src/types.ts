export type CategoryId = 'engines' | 'tools' | 'assets' | 'worlds' | 'infra' | 'ai'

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
}
