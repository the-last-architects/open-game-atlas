import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  ArrowUpRight,
  Bot,
  Check,
  ChevronDown,
  CircleDot,
  Code2,
  Command,
  Copy,
  ExternalLink,
  FileJson,
  Filter,
  GitBranch,
  Globe2,
  Layers3,
  Menu,
  PackageCheck,
  PanelLeftClose,
  PanelLeftOpen,
  Rocket,
  Search,
  Server,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Users,
  X,
  Zap,
} from 'lucide-react'
import { categories, creators, deploymentOptions, projects, skills, technologyOptions } from './data/projects'
import { getAtlasDeployUrl, getLaunchOptions } from './lib/project-actions'
import type { CategoryId, Creator, Project, ProjectShowcase, Skill } from './types'

type SortOption = 'relevance' | 'stars' | 'name'

type AtlasTheme = {
  id: 'meadow' | 'neon' | 'ember' | 'violet' | 'tide'
  label: string
  vars: Record<string, string>
}

const atlasThemes: AtlasTheme[] = [
  {
    id: 'meadow',
    label: 'MEADOW',
    vars: {
      '--bg': '#0e130f', '--bg-soft': '#111811', '--surface': '#151d16', '--surface-raised': '#1a241b', '--surface-warm': '#202b20',
      '--line': '#2a382b', '--line-strong': '#3a4b3b', '--text': '#eef4e9', '--muted': '#9aa79a', '--muted-deep': '#6f7d70',
      '--lime': '#c9f768', '--lime-soft': '#e2ff9d', '--orange': '#ffb96e', '--theme-grid': 'rgba(201, 247, 104, .035)',
      '--ai-bg': '#101810', '--terminal-bg': '#0b100c', '--terminal-line': '#334733', '--terminal-text': '#cfe5c6', '--terminal-muted': '#59715b',
      '--card-radius': '7px', '--control-radius': '10px', '--shadow': '0 24px 70px rgba(0, 0, 0, .28)',
    },
  },
  {
    id: 'neon',
    label: 'NEON',
    vars: {
      '--bg': '#0d0f18', '--bg-soft': '#111421', '--surface': '#171b2a', '--surface-raised': '#1d2436', '--surface-warm': '#252e45',
      '--line': '#2a3550', '--line-strong': '#405277', '--text': '#eef3ff', '--muted': '#9ca9c5', '--muted-deep': '#6d7a98',
      '--lime': '#8be9ff', '--lime-soft': '#c7f5ff', '--orange': '#ff8edb', '--theme-grid': 'rgba(139, 233, 255, .045)',
      '--ai-bg': '#101421', '--terminal-bg': '#0a0d16', '--terminal-line': '#2f4265', '--terminal-text': '#c9e6ff', '--terminal-muted': '#53698d',
      '--card-radius': '4px', '--control-radius': '7px', '--shadow': '0 24px 70px rgba(49, 102, 255, .18)',
    },
  },
  {
    id: 'ember',
    label: 'EMBER',
    vars: {
      '--bg': '#17110e', '--bg-soft': '#1d1511', '--surface': '#251b16', '--surface-raised': '#30221a', '--surface-warm': '#3b2a20',
      '--line': '#493329', '--line-strong': '#64473a', '--text': '#fff2e6', '--muted': '#c4a99a', '--muted-deep': '#8f7264',
      '--lime': '#ffc96a', '--lime-soft': '#ffe5ae', '--orange': '#ff8c70', '--theme-grid': 'rgba(255, 201, 106, .04)',
      '--ai-bg': '#1b130f', '--terminal-bg': '#100b08', '--terminal-line': '#5b3b2a', '--terminal-text': '#ffe1c1', '--terminal-muted': '#8e6049',
      '--card-radius': '12px', '--control-radius': '9px', '--shadow': '0 24px 70px rgba(255, 131, 77, .16)',
    },
  },
  {
    id: 'violet',
    label: 'VIOLET',
    vars: {
      '--bg': '#120e1c', '--bg-soft': '#171225', '--surface': '#211932', '--surface-raised': '#2a2040', '--surface-warm': '#352951',
      '--line': '#3f315b', '--line-strong': '#594579', '--text': '#f7f0ff', '--muted': '#b3a5c4', '--muted-deep': '#827493',
      '--lime': '#d7a6ff', '--lime-soft': '#f0d7ff', '--orange': '#ff9fc6', '--theme-grid': 'rgba(215, 166, 255, .04)',
      '--ai-bg': '#160f23', '--terminal-bg': '#0d0915', '--terminal-line': '#503a70', '--terminal-text': '#e4d4ff', '--terminal-muted': '#72578e',
      '--card-radius': '14px', '--control-radius': '11px', '--shadow': '0 24px 70px rgba(163, 106, 255, .2)',
    },
  },
  {
    id: 'tide',
    label: 'TIDE',
    vars: {
      '--bg': '#0a1518', '--bg-soft': '#0d1b20', '--surface': '#12242a', '--surface-raised': '#183039', '--surface-warm': '#203d48',
      '--line': '#24454e', '--line-strong': '#35616b', '--text': '#e9fcfa', '--muted': '#9ab9bb', '--muted-deep': '#66898e',
      '--lime': '#8ef1db', '--lime-soft': '#c8fff3', '--orange': '#ffba8d', '--theme-grid': 'rgba(142, 241, 219, .04)',
      '--ai-bg': '#0d1c21', '--terminal-bg': '#081114', '--terminal-line': '#2c5960', '--terminal-text': '#c8f4ef', '--terminal-muted': '#4c7f83',
      '--card-radius': '9px', '--control-radius': '8px', '--shadow': '0 24px 70px rgba(59, 187, 186, .18)',
    },
  },
]

const pickAtlasTheme = () => {
  let previous = -1
  try {
    previous = Number(window.sessionStorage.getItem('open-game-atlas-theme'))
  } catch {
    // Private browsing can disable session storage. A random theme still works.
  }

  let index = Math.floor(Math.random() * atlasThemes.length)
  if (atlasThemes.length > 1 && index === previous) index = (index + 1) % atlasThemes.length

  try {
    window.sessionStorage.setItem('open-game-atlas-theme', String(index))
  } catch {
    // The theme is visual state only, so storage failure is safe to ignore.
  }
  return atlasThemes[index]
}

const publicPath = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
const coverPath = (project: Project) => publicPath(project.cover ?? `covers/${project.id}.webp`)

const categoryIcon: Record<string, typeof Layers3> = {
  all: Layers3,
  engines: Globe2,
  tools: SlidersHorizontal,
  assets: PackageCheck,
  worlds: CircleDot,
  infra: Server,
  ai: Bot,
  creators: Users,
  skills: Sparkles,
}

const showcaseKindLabel: Record<ProjectShowcase['kind'], string> = {
  game: 'GAME',
  demo: 'DEMO',
  showcase: 'SHOWCASE',
}

function App() {
  const [theme] = useState<AtlasTheme>(pickAtlasTheme)
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<'all' | CategoryId>('all')
  const [activeSection, setActiveSection] = useState<'projects' | 'creators' | 'skills'>('projects')
  const [technology, setTechnology] = useState<string | null>(null)
  const [deployment, setDeployment] = useState<string | null>(null)
  const [sort, setSort] = useState<SortOption>('relevance')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null)
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [copied, setCopied] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.vars['--bg'])
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
      }
      if (event.key === 'Escape') {
        setSelectedProject(null)
        setSelectedCreator(null)
        setSelectedSkill(null)
        setMobileNavOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [theme])

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const filtered = projects.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory
      const matchesTechnology = !technology || project.technologies.includes(technology) || project.tags.includes(technology)
      const matchesDeployment = !deployment || project.deployment.includes(deployment)
      const searchable = [
        project.name,
        project.tagline,
        project.description,
        project.categoryLabel,
        ...project.tags,
        ...project.technologies,
        ...project.useCases,
      ]
        .join(' ')
        .toLowerCase()
      return matchesCategory && matchesTechnology && matchesDeployment && (!normalizedQuery || searchable.includes(normalizedQuery))
    })

    return [...filtered].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'stars') return Number.parseFloat(b.stars) - Number.parseFloat(a.stars)
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    })
  }, [activeCategory, deployment, query, sort, technology])

  const filteredCreators = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return creators
    return creators.filter((creator) => [creator.name, creator.bio, ...creator.links.map((link) => link.label), ...creator.works.map((work) => work.name)].join(' ').toLowerCase().includes(normalizedQuery))
  }, [query])

  const filteredSkills = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return skills
    return skills.filter((skill) => [skill.name, skill.description, ...skill.tools].join(' ').toLowerCase().includes(normalizedQuery))
  }, [query])

  const featuredProjects = useMemo(() => projects.filter((project) => project.featured), [])
  const leadProject = featuredProjects[0] ?? projects[0]

  const activeFilterCount = Number(Boolean(technology)) + Number(Boolean(deployment))

  const clearFilters = () => {
    setTechnology(null)
    setDeployment(null)
    setQuery('')
    setActiveCategory('all')
  }

  const copyEndpoint = async () => {
    await navigator.clipboard?.writeText(`${window.location.origin}${publicPath('api/projects.json')}`)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const selectCategory = (category: 'all' | CategoryId) => {
    setActiveSection('projects')
    setActiveCategory(category)
    setMobileNavOpen(false)
    window.requestAnimationFrame(() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const selectSection = (section: 'creators' | 'skills') => {
    setActiveSection(section)
    setMobileNavOpen(false)
    window.requestAnimationFrame(() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  return (
    <div className="app-shell" data-theme={theme.id} style={theme.vars as CSSProperties}>
      <aside className={`sidebar ${mobileNavOpen ? 'sidebar--open' : ''} ${sidebarCollapsed ? 'sidebar--collapsed' : ''}`}>
        <div className="sidebar-top">
          <a className="brand" href="#top" aria-label="Open Game Atlas 首页">
            <span className="brand-mark">OG</span>
            <span className="brand-name">Open Game <em>Atlas</em></span>
          </a>
          <button className="icon-button sidebar-collapse" onClick={() => setSidebarCollapsed(!sidebarCollapsed)} aria-label={sidebarCollapsed ? '展开侧栏' : '收起侧栏'} aria-expanded={!sidebarCollapsed}>
            {sidebarCollapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
          </button>
          <button className="icon-button sidebar-close" onClick={() => setMobileNavOpen(false)} aria-label="关闭导航">
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-intro">
          <span className="eyebrow eyebrow--muted"><span className="pulse-dot" /> OPEN DIRECTORY</span>
          <p>一张地图，找到你的游戏栈。</p>
        </div>

        <nav className="category-nav" aria-label="目录导航">
          <div className="nav-label">Explore</div>
          {categories.map((category) => {
            const Icon = categoryIcon[category.id]
            const count = category.id === 'all' ? projects.length : projects.filter((project) => project.category === category.id).length
            const isActive = activeSection === 'projects' && activeCategory === category.id
            return (
              <button
                key={category.id}
                className={`category-link ${isActive ? 'category-link--active' : ''}`}
                style={{ '--category-accent': category.accent } as CSSProperties}
                onClick={() => selectCategory(category.id)}
                aria-current={isActive ? 'page' : undefined}
                title={sidebarCollapsed ? category.label : undefined}
              >
                <span className="category-link__left"><Icon size={16} strokeWidth={isActive ? 2.2 : 1.8} /><span>{category.label}</span></span>
                <span className="category-count">{count.toString().padStart(2, '0')}</span>
              </button>
            )
          })}
          <div className="nav-divider" />
          <button className={`category-link ${activeSection === 'creators' ? 'category-link--active' : ''}`} style={{ '--category-accent': '#8fe6d4' } as CSSProperties} onClick={() => selectSection('creators')} aria-current={activeSection === 'creators' ? 'page' : undefined} title={sidebarCollapsed ? '创作者' : undefined}>
            <span className="category-link__left"><Users size={16} strokeWidth={activeSection === 'creators' ? 2.2 : 1.8} /><span>创作者</span></span>
            <span className="category-count">{creators.length.toString().padStart(2, '0')}</span>
          </button>
          <button className={`category-link ${activeSection === 'skills' ? 'category-link--active' : ''}`} style={{ '--category-accent': '#f1b6ff' } as CSSProperties} onClick={() => selectSection('skills')} aria-current={activeSection === 'skills' ? 'page' : undefined} title={sidebarCollapsed ? 'Skills' : undefined}>
            <span className="category-link__left"><Sparkles size={16} strokeWidth={activeSection === 'skills' ? 2.2 : 1.8} /><span>Skills</span></span>
            <span className="category-count">{skills.length.toString().padStart(2, '0')}</span>
          </button>
        </nav>

        {activeSection === 'projects' && <FilterPanel
          sidebar
          open
          technology={technology}
          deployment={deployment}
          setTechnology={setTechnology}
          setDeployment={setDeployment}
          clearFilters={clearFilters}
        />}

        <div className="sidebar-spacer" />
        <div className="sidebar-bottom">
          <div className="sidebar-meta"><span>27 PROJECTS</span><span className="status-light" /> <span>CURATED</span></div>
        </div>
      </aside>

      {mobileNavOpen && <button className="sidebar-scrim" onClick={() => setMobileNavOpen(false)} aria-label="关闭菜单" />}

      <div className="app-main" id="top">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileNavOpen(true)} aria-label="打开导航"><Menu size={19} /></button>
          <div className="breadcrumbs"><span>Atlas</span><span className="breadcrumb-slash">/</span><span className="breadcrumbs-current">Directory</span></div>
          <div className="topbar-actions">
            <a className="topbar-link" href="https://github.com/the-last-architects" target="_blank" rel="noreferrer"><GitBranch size={15} /> <span>GitHub</span></a>
            <span className="theme-label"><span className="status-light" /> {theme.label}</span>
            <a className="button button--small button--lime" href={getAtlasDeployUrl()} target="_blank" rel="noreferrer"><Rocket size={14} /> Deploy Atlas</a>
          </div>
        </header>

        <main>
          <section className="hero section-pad" aria-labelledby="hero-title">
            <div className="hero-stage">
              <div className="hero-stage__visual" style={{ backgroundImage: `url("${coverPath(leadProject)}")` }}>
                <div className="hero-stage__wash" />
                <div className="hero-stage__meta"><span>NOW IN VIEW</span><span>{leadProject.categoryLabel}</span></div>
                <span className="hero-stage__folio">01 / {featuredProjects.length.toString().padStart(2, '0')}</span>
              </div>
              <div className="hero-stage__copy">
                <div>
                  <div className="eyebrow"><span className="eyebrow-line" /> OPEN GAME ATLAS</div>
                  <h1 id="hero-title">好项目，<span>组成好游戏。</span></h1>
                  <p className="hero-description">找到你的游戏栈。</p>
                </div>
                <div className="hero-stage__footer"><span>{leadProject.name} / {leadProject.license}</span><button className="button button--lime" onClick={() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })}>探索目录 <ArrowUpRight size={14} /></button></div>
              </div>
            </div>

            <div className="search-command" role="search">
              <Search size={20} aria-hidden="true" />
              <input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索引擎、技术、资产或用例…" aria-label="搜索项目" />
              <span className="search-hint"><Command size={12} /> K</span>
            </div>
            <div className="quick-filters" aria-label="快速筛选">
              <span className="quick-label">快速筛选</span>
              {['3D', 'WebGPU', 'CC0'].map((tag) => (
                <button key={tag} className={`quick-chip ${technology === tag ? 'quick-chip--active' : ''}`} onClick={() => setTechnology(technology === tag ? null : tag)}>{tag}</button>
              ))}
            </div>
          </section>

          <section className="stats-row section-pad" aria-label="目录统计">
            <div className="stat"><span className="stat-label">INDEXED PROJECTS</span><strong>{projects.length.toString().padStart(2, '0')}</strong><span className="stat-note">active</span></div>
            <div className="stat"><span className="stat-label">OPEN LICENSES</span><strong>09</strong><span className="stat-note">MIT · Apache · CC0</span></div>
            <div className="stat"><span className="stat-label">DATA ACCESS</span><strong>100<span className="stat-unit">%</span></strong><span className="stat-note">JSON · MCP</span></div>
            <div className="stat stat--accent"><span className="stat-label">LAST CURATED</span><strong>DEC 18</strong><span className="stat-note"><span className="status-light" /> v0.2</span></div>
          </section>

          <section className="featured-section section-pad" aria-labelledby="featured-title">
            <div className="featured-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> RECOMMENDED</div>
                <h2 id="featured-title">先看这些</h2>
              </div>
              <span className="featured-hint">横向滚动</span>
            </div>
            <div className="featured-rail">
              {featuredProjects.map((project) => <FeaturedCard key={project.id} project={project} onOpen={() => setSelectedProject(project)} />)}
            </div>
          </section>

          <section className="explorer section-pad" id="explore" aria-labelledby="explorer-title">
            <div className="section-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> {activeSection === 'projects' ? 'DIRECTORY' : activeSection === 'creators' ? 'CREATORS' : 'SKILLS'}</div>
                <h2 id="explorer-title">{activeSection === 'projects' ? '选择你的栈' : activeSection === 'creators' ? '认识创作者' : '按能力找项目'}</h2>
              </div>
              <div className="heading-meta"><span className="live-dot" /> {activeSection === 'projects' ? `${filteredProjects.length} 项目` : activeSection === 'creators' ? `${filteredCreators.length} 创作者` : `${filteredSkills.length} skills`}</div>
            </div>
            {activeSection === 'projects' ? (
              <>
                <div className="explorer-toolbar">
                  <button className={`filter-toggle ${filtersOpen ? 'filter-toggle--active' : ''}`} onClick={() => setFiltersOpen(!filtersOpen)}><Filter size={15} /> 筛选 {activeFilterCount > 0 && <span>{activeFilterCount}</span>}</button>
                  <div className="active-pills">
                    {technology && <button className="active-pill" onClick={() => setTechnology(null)}>{technology} <X size={12} /></button>}
                    {deployment && <button className="active-pill" onClick={() => setDeployment(null)}>{deploymentOptions.find((option) => option.id === deployment)?.label} <X size={12} /></button>}
                    {(technology || deployment || query) && <button className="clear-button" onClick={clearFilters}>清除全部</button>}
                  </div>
                  <label className="sort-select"><span>排序</span><select value={sort} onChange={(event) => setSort(event.target.value as SortOption)}><option value="relevance">推荐优先</option><option value="stars">社区热度</option><option value="name">名称 A–Z</option></select><ChevronDown size={14} /></label>
                </div>
                <div className="explorer-body">
                  <FilterPanel
                    open={filtersOpen}
                    technology={technology}
                    deployment={deployment}
                    setTechnology={setTechnology}
                    setDeployment={setDeployment}
                    clearFilters={clearFilters}
                  />
                  <div className="projects-pane">
                    {filteredProjects.length > 0 ? (
                      <div className="project-grid project-grid--matrix">
                        {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} onOpen={() => setSelectedProject(project)} />)}
                      </div>
                    ) : (
                      <div className="empty-state"><span className="empty-icon"><Search size={20} /></span><h3>没有匹配项目</h3><p>换个关键词，继续探索。</p><button className="button button--outline" onClick={clearFilters}>清除</button></div>
                    )}
                  </div>
                </div>
              </>
            ) : activeSection === 'creators' ? (
              <CreatorDirectory creators={filteredCreators} onOpen={setSelectedCreator} />
            ) : (
              <SkillDirectory skills={filteredSkills} onOpen={setSelectedSkill} />
            )}
          </section>

          <section className="ai-access section-pad" id="ai-access" aria-labelledby="ai-title">
            <div className="ai-access__glow" />
            <div className="ai-access__copy">
              <div className="eyebrow eyebrow--lime"><span className="eyebrow-line" /> OPEN DATA</div>
              <h2 id="ai-title">给人看，<br /><span>给工具用。</span></h2>
              <p>同一份目录，供人浏览，也供 agent 查询。</p>
              <div className="ai-links"><a href={publicPath('llms.txt')} target="_blank" rel="noreferrer"><FileJson size={15} /> llms.txt <ArrowUpRight size={13} /></a><a href={publicPath('api/projects.json')} target="_blank" rel="noreferrer"><Code2 size={15} /> JSON <ArrowUpRight size={13} /></a><a href="#protocol"><Zap size={15} /> MCP <ArrowUpRight size={13} /></a></div>
            </div>
            <div className="terminal-card" id="protocol">
              <div className="terminal-top"><div className="terminal-dots"><i /><i /><i /></div><span>atlas.query</span><span className="terminal-live">● live</span></div>
              <pre><code><span className="code-muted">{'{'}</span>{'\n'}  <span className="code-key">"intent"</span>: <span className="code-string">"build a cozy 3D village"</span>,{ '\n' }  <span className="code-key">"constraints"</span>: {'{'}{ '\n' }    <span className="code-key">"license"</span>: <span className="code-string">"permissive"</span>,{ '\n' }    <span className="code-key">"target"</span>: <span className="code-string">"web"</span>{ '\n' }  {'}'},{ '\n' }  <span className="code-key">"results"</span>: <span className="code-number">04</span>{ '\n'}<span className="code-muted">{'}'}</span></code></pre>
              <button className="copy-endpoint" onClick={copyEndpoint}>{copied ? <Check size={14} /> : <Copy size={14} />} {copied ? '已复制 API 地址' : '复制 API 地址'}</button>
            </div>
          </section>

          <footer className="footer section-pad">
            <div className="footer-brand"><span className="brand-mark brand-mark--small">OG</span><span>Open Game Atlas</span></div>
            <p>一个开放、可组合、面向未来的游戏开发目录。</p>
            <div className="footer-links"><a href="https://github.com/the-last-architects/open-game-atlas" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a><a href={publicPath('api/projects.json')}>API</a><a href={publicPath('llms.txt')}>llms.txt</a><span>MIT · 2026</span></div>
          </footer>
        </main>
      </div>

      {selectedProject && <DetailDrawer project={selectedProject} onClose={() => setSelectedProject(null)} onOpenCreator={(creator) => { setSelectedProject(null); setSelectedCreator(creator) }} />}
      {selectedCreator && <CreatorDrawer creator={selectedCreator} onClose={() => setSelectedCreator(null)} onOpenProject={(project) => { setSelectedCreator(null); setSelectedProject(project) }} />}
      {selectedSkill && <SkillDrawer skill={selectedSkill} onClose={() => setSelectedSkill(null)} onOpenProject={(project) => { setSelectedSkill(null); setSelectedProject(project) }} />}
    </div>
  )
}

function FilterPanel({
  sidebar = false,
  open,
  technology,
  deployment,
  setTechnology,
  setDeployment,
  clearFilters,
}: {
  sidebar?: boolean
  open: boolean
  technology: string | null
  deployment: string | null
  setTechnology: (value: string | null) => void
  setDeployment: (value: string | null) => void
  clearFilters: () => void
}) {
  const [sidebarExpanded, setSidebarExpanded] = useState(false)
  const panelOpen = sidebar ? sidebarExpanded : open

  return (
    <div className={`filter-panel ${sidebar ? 'filter-panel--sidebar' : ''} ${panelOpen ? 'filter-panel--open' : ''} ${sidebarExpanded ? 'filter-panel--sidebar-open' : ''}`} aria-label="项目筛选">
      <div className="filter-panel__heading"><button className="filter-panel__toggle" onClick={() => sidebar && setSidebarExpanded(!sidebarExpanded)} aria-expanded={sidebar ? sidebarExpanded : open}><span>筛选</span>{sidebar && <ChevronDown size={13} />}</button><button onClick={clearFilters}>重置</button></div>
      <div className="filter-panel__body">
        <div className="filter-group"><span className="filter-label">TECHNOLOGY</span><div className="filter-options">{technologyOptions.map((option) => <button key={option} className={`filter-option ${technology === option ? 'filter-option--active' : ''}`} onClick={() => setTechnology(technology === option ? null : option)}><span className="filter-check">{technology === option && <Check size={11} />}</span>{option}</button>)}</div></div>
        <div className="filter-group"><span className="filter-label">CAN RUN ON</span><div className="filter-options">{deploymentOptions.map((option) => <button key={option.id} className={`filter-option ${deployment === option.id ? 'filter-option--active' : ''}`} onClick={() => setDeployment(deployment === option.id ? null : option.id)}><span className="filter-check">{deployment === option.id && <Check size={11} />}</span>{option.label}</button>)}</div></div>
      </div>
    </div>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const tileSize = project.featured ? 'matrix-tile--featured' : 'matrix-tile--regular'

  return (
    <article className={`matrix-tile matrix-tile--${project.category} ${tileSize}`} style={{ '--card-accent': project.accent } as CSSProperties}>
      <button className="matrix-tile__button" onClick={onOpen} aria-label={`查看 ${project.name} 详情`}>
        <div className="matrix-tile__image" style={{ backgroundImage: `url("${coverPath(project)}")` }}>
          <div className="matrix-tile__wash" />
          <div className="matrix-tile__top"><span className="matrix-tile__category">{project.categoryLabel}</span><span className="matrix-tile__mark">{project.mark}</span></div>
          <div className="matrix-tile__hover"><span className="matrix-tile__eyebrow">{project.license}</span><h3>{project.name}</h3><p>{project.tagline}</p></div>
          <div className="matrix-tile__mobile-label"><strong>{project.name}</strong><span>{project.categoryLabel}</span></div>
        </div>
      </button>
    </article>
  )
}

function FeaturedCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="featured-card" style={{ '--card-accent': project.accent } as CSSProperties}>
      <button className="featured-card__button" onClick={onOpen} aria-label={`查看 ${project.name} 详情`}>
        <div className="featured-card__image" style={{ backgroundImage: `url("${coverPath(project)}")` }} />
        <div className="featured-card__veil" />
        <div className="featured-card__meta"><span>{project.categoryLabel}</span><span>{project.license}</span></div>
        <div className="featured-card__copy"><h3>{project.name}</h3><p>{project.tagline}</p></div>
      </button>
    </article>
  )
}

function CreatorDirectory({ creators, onOpen }: { creators: Creator[]; onOpen: (creator: Creator) => void }) {
  return (
    <div className="catalog-grid catalog-grid--creators">
      {creators.length ? creators.map((creator) => (
        <article className="catalog-card creator-card" key={creator.id} style={{ '--card-accent': creator.accent } as CSSProperties}>
          <button className="catalog-card__button" onClick={() => onOpen(creator)} aria-label={`查看 ${creator.name}`}>
            <div className="catalog-card__top"><span className="project-mark" style={{ background: creator.accent }}>{creator.mark}</span><span className="catalog-card__type">{creator.type.toUpperCase()}</span></div>
            <div className="catalog-card__body"><h3>{creator.name}</h3><p>{creator.bio}</p></div>
            <div className="catalog-card__footer"><span>{creator.projectIds.length} 个项目</span><span>{creator.links.map((link) => link.label).join(' · ')}</span><ArrowUpRight size={14} /></div>
          </button>
        </article>
      )) : <EmptyDirectory label="没有匹配创作者" />}
    </div>
  )
}

function SkillDirectory({ skills, onOpen }: { skills: Skill[]; onOpen: (skill: Skill) => void }) {
  return (
    <div className="catalog-grid catalog-grid--skills">
      {skills.length ? skills.map((skill) => (
        <article className="catalog-card skill-card" key={skill.id} style={{ '--card-accent': skill.accent } as CSSProperties}>
          <button className="catalog-card__button" onClick={() => onOpen(skill)} aria-label={`查看 ${skill.name}`}>
            <div className="catalog-card__top"><span className="skill-mark" style={{ color: skill.accent, borderColor: skill.accent }}>{skill.mark}</span><span className="catalog-card__type">{skill.projectIds.length} PROJECTS</span></div>
            <div className="catalog-card__body"><h3>{skill.name}</h3><p>{skill.description}</p></div>
            <div className="catalog-card__footer"><span>{skill.tools.slice(0, 2).join(' · ')}</span><ArrowUpRight size={14} /></div>
          </button>
        </article>
      )) : <EmptyDirectory label="没有匹配 skill" />}
    </div>
  )
}

function EmptyDirectory({ label }: { label: string }) {
  return <div className="empty-state"><span className="empty-icon"><Search size={20} /></span><h3>{label}</h3><p>换个关键词，继续探索。</p></div>
}

function DetailDrawer({ project, onClose, onOpenCreator }: { project: Project; onClose: () => void; onOpenCreator?: (creator: Creator) => void }) {
  const launchOptions = getLaunchOptions(project)
  const projectCreators = (project.creatorIds ?? []).map((id) => creators.find((creator) => creator.id === id)).filter((creator): creator is Creator => Boolean(creator))

  return (
    <div className="drawer-layer" role="presentation">
      <button className="drawer-scrim" onClick={onClose} aria-label="关闭项目详情" />
      <aside className="detail-drawer" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <div className="detail-head"><div className="detail-cover" style={{ backgroundImage: `url("${coverPath(project)}")` }}><span className="project-mark project-mark--large" style={{ background: project.accent }}>{project.mark}</span><button className="icon-button detail-close" onClick={onClose} aria-label="关闭详情"><X size={18} /></button></div></div>
        <div className="detail-content">
          <span className="eyebrow"><span className="eyebrow-line" /> {project.categoryLabel.toUpperCase()}</span>
          <h2 id="detail-title">{project.name}</h2>
          <p className="detail-tagline">{project.tagline}</p>
          <p className="detail-description">{project.description}</p>
          <div className="detail-stats">
            <div><span>LICENSE</span><strong>{project.license}</strong></div>
            <div><span>COMMUNITY</span><strong>{project.stars} stars</strong></div>
            <div><span>STATUS</span><strong>{project.updated}</strong></div>
          </div>
          <div className="detail-section">
            <span className="filter-label">WHY IT BELONGS HERE</span>
            <ul>{project.highlights.map((highlight) => <li key={highlight}><Check size={14} />{highlight}</li>)}</ul>
          </div>
          <div className="detail-section">
            <span className="filter-label">GOOD FOR</span>
            <div className="detail-usecases">{project.useCases.map((useCase) => <span key={useCase}>{useCase}</span>)}</div>
          </div>
          <div className="detail-section">
            <span className="filter-label">USED IN / SHOWCASES</span>
            {project.showcases?.length ? (
              <div className="showcase-list">
                {project.showcases.map((showcase) => (
                  <a className="showcase-item" key={`${showcase.kind}-${showcase.name}`} href={showcase.url} target="_blank" rel="noreferrer">
                    <span className={`showcase-kind showcase-kind--${showcase.kind}`}>{showcaseKindLabel[showcase.kind]}</span>
                    <span className="showcase-item__body">
                      <strong>{showcase.name}</strong>
                      {showcase.note && <small>{showcase.note}</small>}
                      {showcase.stack?.length ? <span className="showcase-stack">{showcase.stack.map((item) => <span key={item}>{item}</span>)}</span> : null}
                    </span>
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            ) : <p className="detail-empty">公开案例正在收录。</p>}
          </div>
          <div className="detail-section">
            <span className="filter-label">CREATED BY</span>
            {projectCreators.length ? (
              <div className="creator-links">
                {projectCreators.map((creator) => <button className="creator-link" key={creator.id} onClick={() => onOpenCreator?.(creator)}><span className="creator-link__mark" style={{ background: creator.accent }}>{creator.mark}</span><span>{creator.name}</span><ArrowUpRight size={13} /></button>)}
              </div>
            ) : <p className="detail-empty">创作者信息正在收录。</p>}
          </div>
          <div className="detail-section">
            <span className="filter-label">STACK</span>
            <div className="detail-usecases">{project.technologies.map((item) => <span key={item}>{item}</span>)}</div>
          </div>
        </div>
        <div className="detail-actions"><div className="launch-heading"><span>START HERE</span><strong>从这里开始</strong></div><div className="launch-grid">{launchOptions.map((option) => <a className={`launch-option launch-option--${option.id}`} key={option.id} href={option.href} target="_blank" rel="noreferrer"><span className="launch-option__icon">{option.id === 'codespaces' ? <Rocket size={15} /> : option.id === 'vercel' ? <Zap size={15} /> : option.id === 'browser' ? <Globe2 size={15} /> : <GitBranch size={15} />}</span><span><strong>{option.label}</strong><small>{option.description}</small></span><ArrowUpRight size={13} /></a>)}</div><a className="docs-link" href={project.docs} target="_blank" rel="noreferrer"><BookIcon /> 文档 <ExternalLink size={14} /></a><div className="setup-line"><Terminal size={14} /><code>{project.setup}</code><Copy size={13} /></div></div>
      </aside>
    </div>
  )
}

function CreatorDrawer({ creator, onClose, onOpenProject }: { creator: Creator; onClose: () => void; onOpenProject?: (project: Project) => void }) {
  const creatorProjects = creator.projectIds.map((id) => projects.find((project) => project.id === id)).filter((project): project is Project => Boolean(project))
  const creatorGames = creatorProjects.flatMap((project) => (project.showcases ?? []).filter((showcase) => showcase.kind === 'game').map((showcase) => ({ ...showcase, projectName: project.name })))

  return (
    <div className="drawer-layer" role="presentation">
      <button className="drawer-scrim" onClick={onClose} aria-label="关闭创作者详情" />
      <aside className="detail-drawer profile-drawer" role="dialog" aria-modal="true" aria-labelledby="creator-title">
        <div className="profile-head" style={{ '--profile-accent': creator.accent } as CSSProperties}><span className="profile-mark">{creator.mark}</span><button className="icon-button detail-close" onClick={onClose} aria-label="关闭详情"><X size={18} /></button></div>
        <div className="detail-content">
          <span className="eyebrow"><span className="eyebrow-line" /> {creator.type.toUpperCase()}</span>
          <h2 id="creator-title">{creator.name}</h2>
          <p className="detail-description profile-bio">{creator.bio}</p>
          <div className="profile-links">{creator.links.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer"><span>{link.label}</span><ArrowUpRight size={13} /></a>)}</div>
          <div className="detail-section">
            <span className="filter-label">PROJECTS / GAMES</span>
            <div className="profile-projects">
              {creatorProjects.map((project) => <button key={project.id} onClick={() => onOpenProject?.(project)}><span className="creator-link__mark" style={{ background: project.accent }}>{project.mark}</span><span><strong>{project.name}</strong><small>{project.categoryLabel}</small></span><ArrowUpRight size={13} /></button>)}
            </div>
          </div>
          {creatorGames.length ? <div className="detail-section"><span className="filter-label">PUBLIC GAMES / CASES</span><div className="showcase-list">{creatorGames.map((game) => <a className="showcase-item" key={`${game.projectName}-${game.name}`} href={game.url} target="_blank" rel="noreferrer"><span className="showcase-kind showcase-kind--game">GAME</span><span className="showcase-item__body"><strong>{game.name}</strong><small>{game.projectName} · 公开案例</small></span><ArrowUpRight size={13} /></a>)}</div></div> : null}
          <div className="detail-section">
            <span className="filter-label">PUBLIC WORKS</span>
            <div className="showcase-list">{creator.works.map((work) => <a className="showcase-item" key={`${work.kind}-${work.name}`} href={work.url} target="_blank" rel="noreferrer"><span className="showcase-kind showcase-kind--showcase">{work.kind.toUpperCase()}</span><span className="showcase-item__body"><strong>{work.name}</strong>{work.note && <small>{work.note}</small>}</span><ArrowUpRight size={13} /></a>)}</div>
          </div>
        </div>
      </aside>
    </div>
  )
}

function SkillDrawer({ skill, onClose, onOpenProject }: { skill: Skill; onClose: () => void; onOpenProject?: (project: Project) => void }) {
  const skillProjects = skill.projectIds.map((id) => projects.find((project) => project.id === id)).filter((project): project is Project => Boolean(project))
  const skillCreators = (skill.creatorIds ?? []).map((id) => creators.find((creator) => creator.id === id)).filter((creator): creator is Creator => Boolean(creator))

  return (
    <div className="drawer-layer" role="presentation">
      <button className="drawer-scrim" onClick={onClose} aria-label="关闭 skill 详情" />
      <aside className="detail-drawer profile-drawer" role="dialog" aria-modal="true" aria-labelledby="skill-title">
        <div className="profile-head profile-head--skill" style={{ '--profile-accent': skill.accent } as CSSProperties}><span className="profile-mark profile-mark--word">{skill.mark}</span><button className="icon-button detail-close" onClick={onClose} aria-label="关闭详情"><X size={18} /></button></div>
        <div className="detail-content">
          <span className="eyebrow"><span className="eyebrow-line" /> SKILL</span>
          <h2 id="skill-title">{skill.name}</h2>
          <p className="detail-description profile-bio">{skill.description}</p>
          <div className="detail-section"><span className="filter-label">TOOLS IN THIS PATH</span><div className="detail-usecases">{skill.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
          <div className="detail-section"><span className="filter-label">RELATED PROJECTS</span><div className="profile-projects">{skillProjects.map((project) => <button key={project.id} onClick={() => onOpenProject?.(project)}><span className="creator-link__mark" style={{ background: project.accent }}>{project.mark}</span><span><strong>{project.name}</strong><small>{project.tagline}</small></span><ArrowUpRight size={13} /></button>)}</div></div>
          {skillCreators.length ? <div className="detail-section"><span className="filter-label">CREATORS</span><div className="creator-links">{skillCreators.map((creator) => <a className="creator-link" key={creator.id} href={creator.links[0]?.href} target="_blank" rel="noreferrer"><span className="creator-link__mark" style={{ background: creator.accent }}>{creator.mark}</span><span>{creator.name}</span><ArrowUpRight size={13} /></a>)}</div></div> : null}
        </div>
      </aside>
    </div>
  )
}

function BookIcon() {
  return <span className="book-icon"><Code2 size={15} /></span>
}

export default App
