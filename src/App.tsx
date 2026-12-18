import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  ArrowUpRight,
  Bot,
  Braces,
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
  Plus,
  Rocket,
  Search,
  Server,
  SlidersHorizontal,
  Sparkles,
  Star,
  Terminal,
  X,
  Zap,
} from 'lucide-react'
import { categories, deploymentOptions, projects, technologyOptions } from './data/projects'
import type { CategoryId, Project } from './types'

type SortOption = 'relevance' | 'stars' | 'name'

const publicPath = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

const categoryIcon: Record<string, typeof Layers3> = {
  all: Layers3,
  engines: Globe2,
  tools: SlidersHorizontal,
  assets: PackageCheck,
  worlds: CircleDot,
  infra: Server,
  ai: Bot,
}

function App() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<'all' | CategoryId>('all')
  const [technology, setTechnology] = useState<string | null>(null)
  const [deployment, setDeployment] = useState<string | null>(null)
  const [sort, setSort] = useState<SortOption>('relevance')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
      }
      if (event.key === 'Escape') {
        setSelectedProject(null)
        setMobileNavOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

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
    setActiveCategory(category)
    setMobileNavOpen(false)
    window.requestAnimationFrame(() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNavOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar-top">
          <a className="brand" href="#top" aria-label="Open Game Atlas 首页">
            <span className="brand-mark">OG</span>
            <span className="brand-name">Open Game <em>Atlas</em></span>
          </a>
          <button className="icon-button sidebar-close" onClick={() => setMobileNavOpen(false)} aria-label="关闭导航">
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-intro">
          <span className="eyebrow eyebrow--muted"><span className="pulse-dot" /> OPEN DIRECTORY / 01</span>
          <p>给人和 AI 都好用的<br /><strong>开源游戏开发地图</strong></p>
        </div>

        <nav className="category-nav" aria-label="项目分类">
          <div className="nav-label">Explore the stack</div>
          {categories.map((category) => {
            const Icon = categoryIcon[category.id]
            const count = category.id === 'all' ? projects.length : projects.filter((project) => project.category === category.id).length
            const isActive = activeCategory === category.id
            return (
              <button
                key={category.id}
                className={`category-link ${isActive ? 'category-link--active' : ''}`}
                onClick={() => selectCategory(category.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="category-link__left"><Icon size={16} strokeWidth={isActive ? 2.2 : 1.8} /><span>{category.label}</span></span>
                <span className="category-count">{count.toString().padStart(2, '0')}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-spacer" />
        <div className="sidebar-bottom">
          <div className="signal-card">
            <span className="signal-card__icon"><Sparkles size={16} /></span>
            <div>
              <strong>缺一个项目？</strong>
              <span>提交到 Atlas</span>
            </div>
            <ArrowUpRight size={14} />
          </div>
          <div className="sidebar-meta"><span>v0.1 / FOUNDATION</span><span className="status-light" /> <span>LIVE DATA SOON</span></div>
        </div>
      </aside>

      {mobileNavOpen && <button className="sidebar-scrim" onClick={() => setMobileNavOpen(false)} aria-label="关闭菜单" />}

      <div className="app-main" id="top">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileNavOpen(true)} aria-label="打开导航"><Menu size={19} /></button>
          <div className="breadcrumbs"><span>Atlas</span><span className="breadcrumb-slash">/</span><span className="breadcrumbs-current">Directory</span></div>
          <div className="topbar-actions">
            <a className="topbar-link" href="https://github.com/the-last-architects" target="_blank" rel="noreferrer"><GitBranch size={15} /> <span>GitHub</span></a>
            <a className="topbar-link topbar-link--quiet" href="#ai-access"><Braces size={15} /> <span>For AI</span></a>
            <a className="button button--small button--lime" href="https://github.com/the-last-architects/open-game-atlas" target="_blank" rel="noreferrer"><Plus size={15} /> Add project</a>
          </div>
        </header>

        <main>
          <section className="hero section-pad" aria-labelledby="hero-title">
            <div className="hero-grid">
              <div className="hero-copy">
                <div className="eyebrow"><span className="eyebrow-line" /> THE OPEN GAME STACK</div>
                <h1 id="hero-title">从想法到可玩的游戏，<span>找到下一块基石。</span></h1>
                <p className="hero-description">Open Game Atlas 收集、整理并连接开源的引擎、工具、资产与基础设施，让每一个游戏想法都能从正确的起点开始。</p>
                <div className="hero-actions">
                  <button className="button button--lime" onClick={() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })}><Rocket size={16} /> 开始探索 <ArrowUpRight size={14} /></button>
                  <a className="text-link" href="#ai-access"><Bot size={16} /> 给 AI 的入口 <ArrowUpRight size={13} /></a>
                </div>
              </div>
              <div className="hero-signal" aria-label="目录状态">
                <div className="orbital orbital--one" />
                <div className="orbital orbital--two" />
                <div className="hero-signal__core"><span>OGA</span><small>OPEN<br />STACK</small></div>
                <span className="signal-node signal-node--a" /><span className="signal-node signal-node--b" /><span className="signal-node signal-node--c" />
                <div className="hero-signal__caption"><span className="status-light" /> <strong>INDEXING THE OPEN WEB</strong><span> / </span><span>14 PROJECTS READY</span></div>
              </div>
            </div>

            <div className="search-command" role="search">
              <Search size={20} aria-hidden="true" />
              <input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索引擎、技术、资产或用例…" aria-label="搜索项目" />
              <span className="search-hint"><Command size={12} /> K</span>
            </div>
            <div className="quick-filters" aria-label="快速筛选">
              <span className="quick-label">TRY A LENS</span>
              {['3D', 'WebGPU', '程序化', '多人', 'CC0'].map((tag) => (
                <button key={tag} className={`quick-chip ${technology === tag ? 'quick-chip--active' : ''}`} onClick={() => setTechnology(technology === tag ? null : tag)}>{tag}</button>
              ))}
            </div>
          </section>

          <section className="stats-row section-pad" aria-label="目录统计">
            <div className="stat"><span className="stat-label">INDEXED PROJECTS</span><strong>{projects.length.toString().padStart(2, '0')}</strong><span className="stat-note">and growing</span></div>
            <div className="stat"><span className="stat-label">OPEN LICENSES</span><strong>09</strong><span className="stat-note">MIT · Apache · CC0</span></div>
            <div className="stat"><span className="stat-label">AI READY</span><strong>100<span className="stat-unit">%</span></strong><span className="stat-note">JSON · llms.txt · MCP</span></div>
            <div className="stat stat--accent"><span className="stat-label">LAST CURATED</span><strong>DEC 18</strong><span className="stat-note"><span className="status-light" /> v0.1 foundation</span></div>
          </section>

          <section className="explorer section-pad" id="explore" aria-labelledby="explorer-title">
            <div className="section-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> DIRECTORY</div>
                <h2 id="explorer-title">找到适合你的栈</h2>
              </div>
              <div className="heading-meta"><span className="live-dot" /> {filteredProjects.length} 个结果 · 手工策展</div>
            </div>
            <div className="explorer-toolbar">
              <button className={`filter-toggle ${filtersOpen ? 'filter-toggle--active' : ''}`} onClick={() => setFiltersOpen(!filtersOpen)}><Filter size={15} /> 筛选器 {activeFilterCount > 0 && <span>{activeFilterCount}</span>}</button>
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
                  <div className="project-grid">
                    {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} onOpen={() => setSelectedProject(project)} />)}
                  </div>
                ) : (
                  <div className="empty-state"><span className="empty-icon"><Search size={20} /></span><h3>没有匹配的项目</h3><p>换一个关键词或清除筛选器，继续在开放栈里寻找。</p><button className="button button--outline" onClick={clearFilters}>清除筛选</button></div>
                )}
              </div>
            </div>
          </section>

          <section className="ai-access section-pad" id="ai-access" aria-labelledby="ai-title">
            <div className="ai-access__glow" />
            <div className="ai-access__copy">
              <div className="eyebrow eyebrow--lime"><span className="eyebrow-line" /> BUILT FOR HUMANS + AGENTS</div>
              <h2 id="ai-title">让 AI 也能<br /><span>读懂这张地图。</span></h2>
              <p>目录数据保持结构化、可引用、可复现。让你的 agent 先理解项目，再决定下载、组合或部署什么。</p>
              <div className="ai-links"><a href={publicPath('llms.txt')} target="_blank" rel="noreferrer"><FileJson size={15} /> llms.txt <ArrowUpRight size={13} /></a><a href={publicPath('api/projects.json')} target="_blank" rel="noreferrer"><Code2 size={15} /> JSON API <ArrowUpRight size={13} /></a><a href="#protocol"><Zap size={15} /> MCP protocol <ArrowUpRight size={13} /></a></div>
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

      {selectedProject && <DetailDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </div>
  )
}

function FilterPanel({
  open,
  technology,
  deployment,
  setTechnology,
  setDeployment,
  clearFilters,
}: {
  open: boolean
  technology: string | null
  deployment: string | null
  setTechnology: (value: string | null) => void
  setDeployment: (value: string | null) => void
  clearFilters: () => void
}) {
  return (
    <aside className={`filter-panel ${open ? 'filter-panel--open' : ''}`} aria-label="项目筛选">
      <div className="filter-panel__heading"><span>Refine your search</span><button onClick={clearFilters}>重置</button></div>
      <div className="filter-group"><span className="filter-label">TECHNOLOGY</span><div className="filter-options">{technologyOptions.map((option) => <button key={option} className={`filter-option ${technology === option ? 'filter-option--active' : ''}`} onClick={() => setTechnology(technology === option ? null : option)}><span className="filter-check">{technology === option && <Check size={11} />}</span>{option}</button>)}</div></div>
      <div className="filter-group"><span className="filter-label">CAN RUN ON</span><div className="filter-options">{deploymentOptions.map((option) => <button key={option.id} className={`filter-option ${deployment === option.id ? 'filter-option--active' : ''}`} onClick={() => setDeployment(deployment === option.id ? null : option.id)}><span className="filter-check">{deployment === option.id && <Check size={11} />}</span>{option.label}</button>)}</div></div>
      <div className="filter-note"><Sparkles size={14} /><span>筛选器会组合工作。你可以同时选择一个技术和一个运行环境。</span></div>
    </aside>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="project-card" style={{ '--card-accent': project.accent } as CSSProperties}>
      <div className="project-card__top"><span className="project-mark">{project.mark}</span><div className="project-card__meta"><span className="project-category">{project.categoryLabel}</span>{project.featured && <span className="featured-label"><Sparkles size={11} /> FEATURED</span>}</div><a className="card-external" href={project.repository} target="_blank" rel="noreferrer" aria-label={`打开 ${project.name} GitHub 仓库`}><GitBranch size={15} /></a></div>
      <button className="project-card__body" onClick={onOpen} aria-label={`查看 ${project.name} 详情`}><h3>{project.name}</h3><p className="project-tagline">{project.tagline}</p><p className="project-description">{project.description}</p><div className="project-tags">{project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div></button>
      <div className="project-card__bottom"><span className="project-stat"><Star size={13} /> {project.stars}</span><span className="project-stat"><span className="license-dot" /> {project.license.split(' / ')[0]}</span><span className={`status-badge status-badge--${project.status}`}>{project.status === 'active' ? '活跃' : project.status === 'rising' ? '上升中' : '实验中'}</span></div>
      <div className="card-hover-line" />
    </article>
  )
}

function DetailDrawer({ project, onClose }: { project: Project; onClose: () => void }) {
  const codespaceUrl = project.repository.startsWith('https://github.com/')
    ? project.repository.replace('https://github.com/', 'https://codespaces.new/')
    : project.repository

  return (
    <div className="drawer-layer" role="presentation">
      <button className="drawer-scrim" onClick={onClose} aria-label="关闭项目详情" />
      <aside className="detail-drawer" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <div className="detail-head"><span className="project-mark project-mark--large" style={{ background: project.accent }}>{project.mark}</span><button className="icon-button" onClick={onClose} aria-label="关闭详情"><X size={18} /></button></div>
        <div className="detail-content"><span className="eyebrow"><span className="eyebrow-line" /> {project.categoryLabel.toUpperCase()}</span><h2 id="detail-title">{project.name}</h2><p className="detail-tagline">{project.tagline}</p><p className="detail-description">{project.description}</p><div className="detail-stats"><div><span>LICENSE</span><strong>{project.license}</strong></div><div><span>COMMUNITY</span><strong>{project.stars} stars</strong></div><div><span>STATUS</span><strong>{project.updated}</strong></div></div><div className="detail-section"><span className="filter-label">WHY IT BELONGS HERE</span><ul>{project.highlights.map((highlight) => <li key={highlight}><Check size={14} />{highlight}</li>)}</ul></div><div className="detail-section"><span className="filter-label">GOOD FOR</span><div className="detail-usecases">{project.useCases.map((useCase) => <span key={useCase}>{useCase}</span>)}</div></div><div className="detail-section"><span className="filter-label">STACK</span><div className="detail-usecases">{project.technologies.map((item) => <span key={item}>{item}</span>)}</div></div></div>
        <div className="detail-actions"><a className="button button--lime button--full" href={project.repository} target="_blank" rel="noreferrer"><GitBranch size={16} /> 打开 GitHub <ArrowUpRight size={14} /></a>{project.category !== 'assets' && <a className="button button--outline button--full" href={codespaceUrl} target="_blank" rel="noreferrer"><Rocket size={15} /> 快速打开开发环境 <ArrowUpRight size={14} /></a>}<a className="button button--outline button--full" href={project.docs} target="_blank" rel="noreferrer"><BookIcon /> 阅读文档 <ExternalLink size={14} /></a><div className="setup-line"><Terminal size={14} /><code>{project.setup}</code><Copy size={13} /></div></div>
      </aside>
    </div>
  )
}

function BookIcon() {
  return <span className="book-icon"><Code2 size={15} /></span>
}

export default App
