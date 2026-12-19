import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'
import { getLaunchOptions } from '../src/lib/project-actions.js'
import { categories, creators, projects, skills } from '../src/data/projects.js'
import type { CategoryId, Creator, Project, Skill } from '../src/types.js'

const categoryIds = ['engines', 'tools', 'assets', 'worlds', 'infra', 'ai'] as const

type ProjectQuery = {
  query?: string
  category?: CategoryId
  technology?: string
  deployment?: string
  license?: string
  limit?: number
}

function searchProjects(input: ProjectQuery) {
  const query = input.query?.trim().toLowerCase()
  const results = projects.filter((project) => {
    const matchesCategory = !input.category || project.category === input.category
    const matchesTechnology = !input.technology || project.technologies.includes(input.technology) || project.tags.includes(input.technology)
    const matchesDeployment = !input.deployment || project.deployment.includes(input.deployment)
    const matchesLicense = !input.license || project.license.toLowerCase().includes(input.license.toLowerCase())
    const searchText = [project.name, project.tagline, project.description, project.categoryLabel, ...project.tags, ...project.technologies, ...project.useCases].join(' ').toLowerCase()
    return matchesCategory && matchesTechnology && matchesDeployment && matchesLicense && (!query || searchText.includes(query))
  })

  return results.slice(0, Math.min(Math.max(input.limit ?? 12, 1), 50)).map(toAgentProject)
}

function toAgentProject(project: Project) {
  return {
    ...project,
    skillIds: skills.filter((skill) => skill.projectIds.includes(project.id)).map((skill) => skill.id),
    cover: `covers/${project.id}.webp`,
    launches: getLaunchOptions(project),
  }
}

function toAgentCreator(creator: Creator) {
  return {
    ...creator,
    projects: creator.projectIds.map((id) => projects.find((project) => project.id === id)?.name).filter(Boolean),
  }
}

function toAgentSkill(skill: Skill) {
  return {
    ...skill,
    projects: skill.projectIds.map((id) => projects.find((project) => project.id === id)?.name).filter(Boolean),
    creators: (skill.creatorIds ?? []).map((id) => creators.find((creator) => creator.id === id)?.name).filter(Boolean),
  }
}

function scoreProject(project: Project, brief: string, target?: string, license?: string) {
  const text = `${project.name} ${project.tagline} ${project.description} ${project.categoryLabel} ${project.tags.join(' ')} ${project.technologies.join(' ')} ${project.useCases.join(' ')}`.toLowerCase()
  const words = brief.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((word) => word.length > 1)
  const briefScore = words.reduce((score, word) => score + (text.includes(word) ? 2 : 0), 0)
  const targetScore = target && project.deployment.includes(target) ? 4 : 0
  const licenseScore = license && project.license.toLowerCase().includes(license.toLowerCase()) ? 4 : 0
  const featuredScore = project.featured ? 1 : 0
  return briefScore + targetScore + licenseScore + featuredScore
}

export function createAtlasServer() {
  const server = new McpServer({
    name: 'open-game-atlas',
    version: '0.2.0',
    websiteUrl: 'https://the-last-architects.github.io/open-game-atlas/',
  })

  server.registerTool('atlas.list_projects', {
    title: 'List Atlas projects',
    description: 'Find open-source game development projects by text, category, technology, deployment target, or license.',
    inputSchema: {
      query: z.string().optional().describe('Natural language search text'),
      category: z.enum(categoryIds).optional(),
      technology: z.string().optional(),
      deployment: z.string().optional(),
      license: z.string().optional(),
      limit: z.number().int().min(1).max(50).default(12),
    },
  }, async (input) => {
    const results = searchProjects(input)
    return {
      content: [{ type: 'text', text: JSON.stringify({ count: results.length, projects: results }, null, 2) }],
      structuredContent: { count: results.length, projects: results },
    }
  })

  server.registerTool('atlas.get_project', {
    title: 'Get an Atlas project',
    description: 'Get a single project record by its stable Atlas id, including related games, demos, showcases, and launch links.',
    inputSchema: { id: z.string().describe('Stable project id, for example godot or threejs') },
  }, async ({ id }) => {
    const project = projects.find((item) => item.id === id)
    if (!project) {
      return { isError: true, content: [{ type: 'text', text: `Project not found: ${id}` }] }
    }
    const result = toAgentProject(project)
    return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }], structuredContent: result }
  })

  server.registerTool('atlas.recommend', {
    title: 'Recommend a game stack',
    description: 'Recommend a small, explainable stack for a game brief. Results are suggestions that should be reviewed before use.',
    inputSchema: {
      brief: z.string().min(3).describe('The game or experience the user wants to build'),
      target: z.string().optional().describe('Target such as web, desktop, mobile, or server'),
      license: z.string().optional().describe('Preferred license family such as MIT, Apache, or CC0'),
      limit: z.number().int().min(1).max(8).default(5),
    },
  }, async ({ brief, target, license, limit }) => {
    const recommendations = projects
      .map((project) => ({ project, score: scoreProject(project, brief, target, license) }))
      .sort((a, b) => b.score - a.score || Number(Boolean(b.project.featured)) - Number(Boolean(a.project.featured)))
      .slice(0, limit)
      .map(({ project, score }) => ({ score, project: toAgentProject(project) }))
    return {
      content: [{ type: 'text', text: JSON.stringify({ brief, target, license, recommendations }, null, 2) }],
      structuredContent: { brief, target, license, recommendations },
    }
  })

  server.registerTool('atlas.list_creators', {
    title: 'List Atlas creators',
    description: 'Find teams, foundations, and people connected to Atlas projects.',
    inputSchema: { query: z.string().optional().describe('Search creator names, bios, links, or works'), limit: z.number().int().min(1).max(50).default(20) },
  }, async ({ query, limit }) => {
    const needle = query?.trim().toLowerCase()
    const results = creators.filter((creator) => !needle || [creator.name, creator.bio, ...creator.works.map((work) => work.name)].join(' ').toLowerCase().includes(needle)).slice(0, limit).map(toAgentCreator)
    return { content: [{ type: 'text', text: JSON.stringify({ count: results.length, creators: results }, null, 2) }], structuredContent: { count: results.length, creators: results } }
  })

  server.registerTool('atlas.get_creator', {
    title: 'Get an Atlas creator',
    description: 'Get one creator with public links, projects, and works.',
    inputSchema: { id: z.string().describe('Stable creator id, for example blender-foundation') },
  }, async ({ id }) => {
    const creator = creators.find((item) => item.id === id)
    if (!creator) return { isError: true, content: [{ type: 'text', text: `Creator not found: ${id}` }] }
    const result = toAgentCreator(creator)
    return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }], structuredContent: result }
  })

  server.registerTool('atlas.list_skills', {
    title: 'List Atlas skills',
    description: 'Find reusable game-making skills and the projects that support them.',
    inputSchema: { query: z.string().optional().describe('Search skill names, descriptions, or tools'), limit: z.number().int().min(1).max(50).default(20) },
  }, async ({ query, limit }) => {
    const needle = query?.trim().toLowerCase()
    const results = skills.filter((skill) => !needle || [skill.name, skill.description, ...skill.tools].join(' ').toLowerCase().includes(needle)).slice(0, limit).map(toAgentSkill)
    return { content: [{ type: 'text', text: JSON.stringify({ count: results.length, skills: results }, null, 2) }], structuredContent: { count: results.length, skills: results } }
  })

  server.registerTool('atlas.get_skill', {
    title: 'Get an Atlas skill',
    description: 'Get one skill with related projects and creators.',
    inputSchema: { id: z.string().describe('Stable skill id, for example web-3d') },
  }, async ({ id }) => {
    const skill = skills.find((item) => item.id === id)
    if (!skill) return { isError: true, content: [{ type: 'text', text: `Skill not found: ${id}` }] }
    const result = toAgentSkill(skill)
    return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }], structuredContent: result }
  })

  server.registerResource('atlas-catalog', 'atlas://catalog', {
    title: 'Open Game Atlas catalog',
    description: 'The current curated project catalog.',
    mimeType: 'application/json',
  }, async (uri) => ({
    contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify({ snapshot: '2026-12-18', categories, count: projects.length, creatorCount: creators.length, skillCount: skills.length, projects: projects.map(toAgentProject), creators: creators.map(toAgentCreator), skills: skills.map(toAgentSkill) }) }],
  }))

  return server
}
