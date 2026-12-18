import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { categories, deploymentOptions, projects, technologyOptions } from '../src/data/projects'

const root = resolve(import.meta.dirname, '..')
const apiDirectory = resolve(root, 'public/api')

await mkdir(apiDirectory, { recursive: true })

const catalog = {
  schemaVersion: '0.1.0',
  name: 'open-game-atlas',
  title: 'Open Game Atlas project catalog',
  description: 'A human- and agent-friendly directory of open-source game development projects.',
  snapshot: '2026-12-18',
  count: projects.length,
  projects,
}

const facets = {
  schemaVersion: '0.1.0',
  categories,
  technologyOptions,
  deploymentOptions,
}

await writeFile(resolve(apiDirectory, 'projects.json'), `${JSON.stringify(catalog, null, 2)}\n`, 'utf8')
await writeFile(resolve(apiDirectory, 'categories.json'), `${JSON.stringify(facets, null, 2)}\n`, 'utf8')
