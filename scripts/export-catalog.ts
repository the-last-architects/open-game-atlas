import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { categories, creators, deploymentOptions, projects, skills, technologyOptions } from '../src/data/projects'
import { getLaunchOptions } from '../src/lib/project-actions'

const root = resolve(import.meta.dirname, '..')
const apiDirectory = resolve(root, 'public/api')
const coverIndexPath = resolve(root, 'public/covers/index.json')

await mkdir(apiDirectory, { recursive: true })

let coverSources: Record<string, { source?: string }> = {}
try {
  const coverIndex = JSON.parse(await readFile(coverIndexPath, 'utf8')) as { covers?: Record<string, { source?: string }> }
  coverSources = coverIndex.covers ?? {}
} catch {
  // Covers are optional during the first catalog sync.
}

const catalog = {
  schemaVersion: '0.1.0',
  name: 'open-game-atlas',
  title: 'Open Game Atlas project catalog',
  description: 'A human- and agent-friendly directory of open-source game development projects.',
  snapshot: '2026-12-18',
  count: projects.length,
  creatorCount: creators.length,
  skillCount: skills.length,
  creators,
  skills,
  projects: projects.map((project) => ({
    ...project,
    skillIds: skills.filter((skill) => skill.projectIds.includes(project.id)).map((skill) => skill.id),
    cover: `covers/${project.id}.webp`,
    coverSource: coverSources[project.id]?.source ?? project.repository,
    launches: getLaunchOptions(project),
  })),
}

const facets = {
  schemaVersion: '0.1.0',
  categories,
  creators,
  skills,
  technologyOptions,
  deploymentOptions,
}

await writeFile(resolve(apiDirectory, 'projects.json'), `${JSON.stringify(catalog, null, 2)}\n`, 'utf8')
await writeFile(resolve(apiDirectory, 'categories.json'), `${JSON.stringify(facets, null, 2)}\n`, 'utf8')
