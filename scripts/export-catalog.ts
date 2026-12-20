import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { localizeCreator, localizeProject, localizeSkill } from '../src/data/catalog-en'
import { categories, creators, deploymentOptions, projects, skills, technologyOptions } from '../src/data/projects'
import { categoryLabels, deploymentLabels, translateTech } from '../src/i18n'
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

const buildCatalog = (locale: 'zh' | 'en') => {
  const localizedCreators = creators.map((creator) => localizeCreator(creator, locale))
  const localizedSkills = skills.map((skill) => localizeSkill(skill, locale))
  const localizedProjects = projects.map((project) => {
    const localized = localizeProject(project, locale)
    return {
      ...localized,
      skillIds: skills.filter((skill) => skill.projectIds.includes(project.id)).map((skill) => skill.id),
      cover: `covers/${project.id}.webp`,
      coverSource: coverSources[project.id]?.source ?? project.repository,
      launches: getLaunchOptions(localized, locale),
    }
  })

  return {
    schemaVersion: '0.1.0',
    locale,
    name: 'open-game-atlas',
    title: 'Open Game Atlas project catalog',
    description: 'A human- and agent-friendly directory of open-source game development projects.',
    snapshot: '2026-12-20',
    count: localizedProjects.length,
    creatorCount: localizedCreators.length,
    skillCount: localizedSkills.length,
    creators: localizedCreators,
    skills: localizedSkills,
    projects: localizedProjects,
  }
}

const catalog = buildCatalog('zh')
const catalogEn = buildCatalog('en')

const facets = {
  schemaVersion: '0.1.0',
  locales: ['en', 'zh'],
  categories: categories.map((cat) => ({
    ...cat,
    labelEn: categoryLabels.en[cat.id],
  })),
  creators,
  skills,
  technologyOptions,
  technologyOptionsEn: technologyOptions.map((tech) => translateTech(tech, 'en')),
  deploymentOptions: deploymentOptions.map((opt) => ({
    ...opt,
    labelEn: deploymentLabels.en[opt.id] ?? opt.label,
  })),
}

await writeFile(resolve(apiDirectory, 'projects.json'), `${JSON.stringify(catalog, null, 2)}\n`, 'utf8')
await writeFile(resolve(apiDirectory, 'projects.en.json'), `${JSON.stringify(catalogEn, null, 2)}\n`, 'utf8')
await writeFile(resolve(apiDirectory, 'categories.json'), `${JSON.stringify(facets, null, 2)}\n`, 'utf8')
