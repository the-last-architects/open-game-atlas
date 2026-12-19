import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  ArrowUpRight,
  Check,
  Compass,
  Layers,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import { FeaturedStage } from './components/FeaturedStage'
import { FrostedStackPanel } from './components/FrostedStackPanel'
import { InspectorSheet } from './components/InspectorSheet'
import type { InspectorTarget } from './components/InspectorSheet'
import { categories, creators, deploymentOptions, projects, skills, technologyOptions } from './data/projects'
import { atlasThemes, pickAtlasTheme } from './themes'
import type { AtlasTheme } from './themes'
import type { CategoryId, Creator, Project, Skill } from './types'

type SortOption = 'relevance' | 'stars' | 'name'
type ActiveSection = 'projects' | 'creators' | 'skills'

const DEFAULT_STACK_IDS = ['godot', 'blender', 'kenney']

const publicPath = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
const coverPath = (project: Project) => publicPath(project.cover ?? `covers/${project.id}.webp`)

function App() {
  const [theme, setTheme] = useState<AtlasTheme>(pickAtlasTheme)
  const [query, setQuery] = useState('')
  const [activeSection, setActiveSection] = useState<ActiveSection>('projects')
  const [activeCategory, setActiveCategory] = useState<'all' | CategoryId>('all')
  const [catalogExpanded, setCatalogExpanded] = useState(true)
  const [filtersExpanded, setFiltersExpanded] = useState(false)
  const [technology, setTechnology] = useState<string | null>(null)
  const [deployment, setDeployment] = useState<string | null>(null)
  const [sort, setSort] = useState<SortOption>('relevance')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [mobileStackOpen, setMobileStackOpen] = useState(false)
  const [stackIds, setStackIds] = useState<string[]>(DEFAULT_STACK_IDS)
  const [inspectorStack, setInspectorStack] = useState<InspectorTarget[]>([])
  const [copiedApi, setCopiedApi] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)

  const currentInspector = inspectorStack[inspectorStack.length - 1] ?? null

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.vars['--paper'])
  }, [theme])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
      }
      if (event.key === 'Escape') {
        if (inspectorStack.length > 0) {
          setInspectorStack([])
        } else if (mobileStackOpen) {
          setMobileStackOpen(false)
        } else if (mobileNavOpen) {
          setMobileNavOpen(false)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [inspectorStack.length, mobileNavOpen, mobileStackOpen])

  const cycleTheme = () => {
    const currentIdx = atlasThemes.findIndex((item) => item.id === theme.id)
    const next = atlasThemes[(currentIdx + 1) % atlasThemes.length]
    setTheme(next)
  }

  const stackProjects = useMemo(
    () =>
      stackIds
        .map((id) => projects.find((project) => project.id === id))
        .filter((project): project is Project => Boolean(project)),
    [stackIds],
  )

  const toggleStack = (project: Project) => {
    setStackIds((prev) =>
      prev.includes(project.id) ? prev.filter((id) => id !== project.id) : [...prev, project.id],
    )
  }

  const addManyToStack = (items: Project[]) => {
    setStackIds((prev) => {
      const next = new Set(prev)
      for (const item of items) next.add(item.id)
      return Array.from(next)
    })
  }

  const openInspector = (target: InspectorTarget) => {
    setInspectorStack([target])
  }

  const pushInspector = (target: InspectorTarget) => {
    setInspectorStack((prev) => [...prev, target])
  }

  const popInspector = () => {
    setInspectorStack((prev) => prev.slice(0, -1))
  }

  const featuredProjects = useMemo(() => projects.filter((project) => project.featured), [])

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const filtered = projects.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory
      const matchesTechnology =
        !technology || project.technologies.includes(technology) || project.tags.includes(technology)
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
      return (
        matchesCategory &&
        matchesTechnology &&
        matchesDeployment &&
        (!normalizedQuery || searchable.includes(normalizedQuery))
      )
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
    return creators.filter((creator) =>
      [
        creator.name,
        creator.bio,
        ...creator.links.map((link) => link.label),
        ...creator.works.map((work) => work.name),
      ]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery),
    )
  }, [query])

  const filteredSkills = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return skills
    return skills.filter((skill) =>
      [skill.name, skill.description, ...skill.tools].join(' ').toLowerCase().includes(normalizedQuery),
    )
  }, [query])

  const clearFilters = () => {
    setTechnology(null)
    setDeployment(null)
    setQuery('')
    setActiveCategory('all')
  }

  const copyApiEndpoint = async () => {
    await navigator.clipboard?.writeText(`${window.location.origin}${publicPath('api/projects.json')}`)
    setCopiedApi(true)
    window.setTimeout(() => setCopiedApi(false), 1600)
  }

  const scrollToCatalog = () => {
    window.requestAnimationFrame(() =>
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    )
  }

  const selectHome = () => {
    setActiveSection('projects')
    setActiveCategory('all')
    setMobileNavOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const selectCategory = (category: 'all' | CategoryId) => {
    setActiveSection('projects')
    setActiveCategory(category)
    setMobileNavOpen(false)
    scrollToCatalog()
  }

  const selectSection = (section: 'creators' | 'skills') => {
    setActiveSection(section)
    setMobileNavOpen(false)
    scrollToCatalog()
  }

  const activeCategoryLabel =
    activeSection === 'creators'
      ? 'creators'
      : activeSection === 'skills'
        ? 'skills'
        : activeCategory === 'all'
          ? 'catalog'
          : categories.find((c) => c.id === activeCategory)?.label ?? 'catalog'

  const hasActiveFilters = Boolean(technology || deployment || query.trim())

  return (
    <div
      className={`studio-shell ${sidebarCollapsed ? 'studio-shell--collapsed' : ''}`}
      data-theme={theme.id}
      style={theme.vars as CSSProperties}
    >
      {/* Left minimalist sticky collapsible sidebar (Ref 2) */}
      <aside
        className={`nav-rail ${mobileNavOpen ? 'nav-rail--open' : ''} ${sidebarCollapsed ? 'nav-rail--collapsed' : ''}`}
        aria-label="主导航"
      >
        <div className="nav-rail__head">
          <a className="wordmark" href="#top" onClick={(e) => { e.preventDefault(); selectHome() }}>
            <span className="wordmark__full">
              open game
              <br />
              atlas<span className="wordmark__dots">::</span>
            </span>
            <span className="wordmark__compact" aria-hidden="true">
              og<span className="wordmark__dots">:</span>
            </span>
          </a>

          <button
            type="button"
            className="quiet-icon-btn nav-rail__collapse"
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            aria-label={sidebarCollapsed ? '展开侧边栏' : '收起侧边栏'}
            aria-expanded={!sidebarCollapsed}
            title={sidebarCollapsed ? '展开侧边栏' : '收起侧边栏'}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={15} strokeWidth={1.6} /> : <PanelLeftClose size={15} strokeWidth={1.6} />}
          </button>

          <button
            type="button"
            className="quiet-icon-btn nav-rail__mobile-close"
            onClick={() => setMobileNavOpen(false)}
            aria-label="关闭导航"
          >
            <X size={17} strokeWidth={1.7} />
          </button>
        </div>

        <nav className="nav-tree">
          <button
            type="button"
            className={`nav-item ${activeSection === 'projects' && activeCategory === 'all' ? 'nav-item--active' : ''}`}
            onClick={selectHome}
            title={sidebarCollapsed ? 'Home' : undefined}
          >
            <span className="nav-item__icon"><Compass size={15} strokeWidth={1.7} /></span>
            <span className="nav-item__label">Home</span>
          </button>

          <div className="nav-group">
            <button
              type="button"
              className={`nav-item nav-item--branch ${activeSection === 'projects' ? 'nav-item--active' : ''}`}
              onClick={() => {
                if (sidebarCollapsed) {
                  setSidebarCollapsed(false)
                  setCatalogExpanded(true)
                  setActiveSection('projects')
                } else {
                  setActiveSection('projects')
                  setCatalogExpanded((prev) => !prev)
                }
              }}
              aria-expanded={catalogExpanded}
              title={sidebarCollapsed ? 'Catalog' : undefined}
            >
              <span className="nav-item__icon"><Layers size={15} strokeWidth={1.7} /></span>
              <span className="nav-item__label">
                Catalog
                <span className="nav-item__sign">{catalogExpanded ? '–' : '+'}</span>
              </span>
            </button>

            {catalogExpanded && !sidebarCollapsed && (
              <div className="nav-sublist">
                {categories.map((category) => {
                  const isActive = activeSection === 'projects' && activeCategory === category.id
                  return (
                    <button
                      type="button"
                      key={category.id}
                      className={`nav-subitem ${isActive ? 'nav-subitem--active' : ''}`}
                      onClick={() => selectCategory(category.id)}
                    >
                      <span>{category.label}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            className={`nav-item ${activeSection === 'creators' ? 'nav-item--active' : ''}`}
            onClick={() => selectSection('creators')}
            title={sidebarCollapsed ? 'Creators' : undefined}
          >
            <span className="nav-item__icon"><Users size={15} strokeWidth={1.7} /></span>
            <span className="nav-item__label">Creators</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeSection === 'skills' ? 'nav-item--active' : ''}`}
            onClick={() => selectSection('skills')}
            title={sidebarCollapsed ? 'Skills' : undefined}
          >
            <span className="nav-item__icon"><Sparkles size={15} strokeWidth={1.7} /></span>
            <span className="nav-item__label">Skills</span>
          </button>

          {!sidebarCollapsed && activeSection === 'projects' && (
            <div className="nav-filter-block">
              <button
                type="button"
                className="nav-filter-toggle"
                onClick={() => setFiltersExpanded((prev) => !prev)}
                aria-expanded={filtersExpanded}
              >
                <span>Filters{technology || deployment ? ' ·' : ''}</span>
                <span>{filtersExpanded ? '–' : '+'}</span>
              </button>

              {filtersExpanded && (
                <div className="nav-filter-body">
                  <div className="nav-filter-group">
                    <span className="micro-label">Tech</span>
                    <div className="nav-filter-list">
                      {technologyOptions.slice(0, 10).map((option) => (
                        <button
                          type="button"
                          key={option}
                          className={`nav-filter-item ${technology === option ? 'nav-filter-item--active' : ''}`}
                          onClick={() => setTechnology(technology === option ? null : option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="nav-filter-group">
                    <span className="micro-label">Target</span>
                    <div className="nav-filter-list">
                      {deploymentOptions.map((option) => (
                        <button
                          type="button"
                          key={option.id}
                          className={`nav-filter-item ${deployment === option.id ? 'nav-filter-item--active' : ''}`}
                          onClick={() => setDeployment(deployment === option.id ? null : option.id)}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </nav>

        <div className="nav-rail__foot">
          {!sidebarCollapsed && (
            <button
              type="button"
              className="theme-switcher"
              onClick={cycleTheme}
              title="每次刷新自动切换风格；点击可立即预览下一套"
            >
              <span className="theme-switcher__dot" />
              <span>
                {theme.code} · {theme.label}
              </span>
            </button>
          )}
          <a
            className="nav-foot-link"
            href="https://github.com/the-last-architects/open-game-atlas"
            target="_blank"
            rel="noreferrer"
            title="GitHub Repository"
          >
            <span>{sidebarCollapsed ? 'GH' : 'GitHub'}</span>
            <ArrowUpRight size={13} strokeWidth={1.6} />
          </a>
        </div>
      </aside>

      {mobileNavOpen && (
        <button
          type="button"
          className="mobile-scrim"
          onClick={() => setMobileNavOpen(false)}
          aria-label="关闭导航"
        />
      )}

      {/* Center editorial canvas */}
      <div className="studio-main" id="top">
        {/* Mobile header bar */}
        <header className="mobile-bar">
          <button
            type="button"
            className="quiet-icon-btn"
            onClick={() => {
              setSidebarCollapsed(false)
              setMobileNavOpen(true)
            }}
            aria-label="打开菜单"
          >
            <Menu size={18} strokeWidth={1.7} />
          </button>
          <a className="mobile-bar__brand" href="#top" onClick={(e) => { e.preventDefault(); selectHome() }}>
            open game atlas<span>::</span>
          </a>
          <button
            type="button"
            className="pill-cta pill-cta--sm"
            onClick={() => setMobileStackOpen(true)}
          >
            stack ({stackProjects.length})
          </button>
        </header>

        <main className="studio-stream">
          {/* Quiet inline search bar */}
          <div className="search-strip" role="search">
            <Search size={15} strokeWidth={1.7} aria-hidden="true" />
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索开源引擎、3D 技术、创作者或 Skill…"
              aria-label="搜索项目"
            />
            {query ? (
              <button
                type="button"
                className="quiet-icon-btn"
                onClick={() => setQuery('')}
                aria-label="清除搜索"
              >
                <X size={14} />
              </button>
            ) : (
              <span className="search-kbd">⌘K</span>
            )}
          </div>

          {/* Immersive Ref 1 Poster Stage (shown on home / projects view when no search query) */}
          {activeSection === 'projects' && !query.trim() && activeCategory === 'all' && !technology && !deployment && (
            <FeaturedStage
              projects={featuredProjects}
              coverPath={coverPath}
              stackIds={stackIds}
              onOpenProject={(project) => openInspector({ kind: 'project', item: project })}
              onToggleStack={toggleStack}
            />
          )}

          {/* Main Catalog / Creators / Skills Section */}
          <section className="catalog-section" id="catalog" aria-labelledby="catalog-heading">
            <div className="catalog-head">
              <div className="catalog-head__left">
                <h1 id="catalog-heading" className="editorial-heading">
                  {activeCategoryLabel}
                </h1>
                <span className="catalog-head__count">
                  {activeSection === 'projects'
                    ? filteredProjects.length
                    : activeSection === 'creators'
                      ? filteredCreators.length
                      : filteredSkills.length}
                </span>
              </div>

              {activeSection === 'projects' && (
                <div className="catalog-head__right">
                  {hasActiveFilters && (
                    <button type="button" className="text-muted-btn" onClick={clearFilters}>
                      清除筛选
                    </button>
                  )}
                  <label className="quiet-select">
                    <select
                      value={sort}
                      onChange={(event) => setSort(event.target.value as SortOption)}
                      aria-label="排序方式"
                    >
                      <option value="relevance">精选优先</option>
                      <option value="stars">社区热度</option>
                      <option value="name">名称 A–Z</option>
                    </select>
                  </label>
                </div>
              )}
            </div>

            {activeSection === 'projects' && (technology || deployment) && (
              <div className="active-filter-strip">
                {technology && (
                  <button
                    type="button"
                    className="filter-tag"
                    onClick={() => setTechnology(null)}
                  >
                    <span>{technology}</span>
                    <X size={11} />
                  </button>
                )}
                {deployment && (
                  <button
                    type="button"
                    className="filter-tag"
                    onClick={() => setDeployment(null)}
                  >
                    <span>{deploymentOptions.find((o) => o.id === deployment)?.label}</span>
                    <X size={11} />
                  </button>
                )}
              </div>
            )}

            {activeSection === 'projects' ? (
              filteredProjects.length > 0 ? (
                <div className="matrix-grid">
                  {filteredProjects.map((project) => (
                    <MatrixTile
                      key={project.id}
                      project={project}
                      inStack={stackIds.includes(project.id)}
                      onOpen={() => openInspector({ kind: 'project', item: project })}
                      onToggleStack={() => toggleStack(project)}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-editorial">
                  <p>没有找到匹配的开源项目。</p>
                  <button type="button" className="pill-cta pill-cta--sm" onClick={clearFilters}>
                    重置全部条件
                  </button>
                </div>
              )
            ) : activeSection === 'creators' ? (
              <CreatorGrid
                items={filteredCreators}
                onOpen={(creator) => openInspector({ kind: 'creator', item: creator })}
              />
            ) : (
              <SkillGrid
                items={filteredSkills}
                onOpen={(skill) => openInspector({ kind: 'skill', item: skill })}
              />
            )}
          </section>

          {/* Quiet editorial Open Data & MCP footer (zero AI slop) */}
          <footer className="editorial-footer" id="open-data">
            <div className="editorial-footer__lead">
              <h2 className="editorial-heading">open data &amp; mcp</h2>
              <p>同一份开放目录，供人浏览，也供 AI Agent 通过 JSON 或 MCP 直接检索。</p>
            </div>
            <div className="editorial-footer__links">
              <a href={publicPath('api/projects.json')} target="_blank" rel="noreferrer">
                projects.json <ArrowUpRight size={12} />
              </a>
              <a href={publicPath('llms.txt')} target="_blank" rel="noreferrer">
                llms.txt <ArrowUpRight size={12} />
              </a>
              <a href={publicPath('mcp.json')} target="_blank" rel="noreferrer">
                mcp.json <ArrowUpRight size={12} />
              </a>
              <button type="button" onClick={copyApiEndpoint}>
                {copiedApi ? '已复制 API' : '复制 API'}
              </button>
            </div>
          </footer>
        </main>
      </div>

      {/* Right sticky Frosted Stack Stage (Ref 2 signature column on wide desktop) */}
      <aside className="stack-column" aria-label="已选游戏栈">
        <FrostedStackPanel
          items={stackProjects}
          coverPath={coverPath}
          publicPath={publicPath}
          onRemove={(id) => setStackIds((prev) => prev.filter((item) => item !== id))}
          onOpenProject={(project) => openInspector({ kind: 'project', item: project })}
          onClear={() => setStackIds([])}
        />
      </aside>

      {/* Compact desktop floating stack trigger when right column collapses (< 1240px) */}
      <button
        type="button"
        className="floating-stack-trigger"
        onClick={() => setMobileStackOpen(true)}
        aria-label={`打开游戏栈 (${stackProjects.length})`}
      >
        <span>stack ({stackProjects.length})</span>
      </button>

      {/* Slide-over Frosted Stack Sheet for tablet/mobile */}
      {mobileStackOpen && (
        <div className="sheet-layer" role="presentation">
          <button
            type="button"
            className="sheet-scrim"
            onClick={() => setMobileStackOpen(false)}
            aria-label="关闭游戏栈"
          />
          <aside className="stack-sheet" role="dialog" aria-modal="true" aria-label="已选游戏栈">
            <FrostedStackPanel
              items={stackProjects}
              coverPath={coverPath}
              publicPath={publicPath}
              onRemove={(id) => setStackIds((prev) => prev.filter((item) => item !== id))}
              onOpenProject={(project) => {
                setMobileStackOpen(false)
                openInspector({ kind: 'project', item: project })
              }}
              onClear={() => setStackIds([])}
              onCloseSheet={() => setMobileStackOpen(false)}
            />
          </aside>
        </div>
      )}

      {/* Editorial Specimen Inspector Sheet (Projects / Creators / Skills) */}
      {currentInspector && (
        <InspectorSheet
          target={currentInspector}
          canGoBack={inspectorStack.length > 1}
          coverPath={coverPath}
          stackIds={stackIds}
          onBack={popInspector}
          onClose={() => setInspectorStack([])}
          onNavigate={pushInspector}
          onToggleStack={toggleStack}
          onAddManyToStack={addManyToStack}
        />
      )}
    </div>
  )
}

function MatrixTile({
  project,
  inStack,
  onOpen,
  onToggleStack,
}: {
  project: Project
  inStack: boolean
  onOpen: () => void
  onToggleStack: () => void
}) {
  return (
    <article
      className={`gallery-tile ${project.featured ? 'gallery-tile--wide' : ''}`}
      style={{ '--tile-accent': project.accent } as CSSProperties}
    >
      <button
        type="button"
        className="gallery-tile__surface"
        onClick={onOpen}
        aria-label={`查看 ${project.name} 详情`}
      >
        <div className="gallery-tile__media">
          <img src={coverPath(project)} alt={project.name} loading="lazy" />
          <div className="gallery-tile__tint" aria-hidden="true" />
        </div>

        {/* Desktop hover smooth editorial title fade-in */}
        <div className="gallery-tile__hover">
          <span className="gallery-tile__cat">{project.categoryLabel}</span>
          <h3>{project.name}</h3>
          <p>{project.tagline}</p>
        </div>

        {/* Subtle resting foot (visible on mobile & subtle caption on desktop) */}
        <div className="gallery-tile__caption">
          <div className="gallery-tile__caption-text">
            <strong>{project.name}</strong>
            <span>{project.license} · {project.categoryLabel}</span>
          </div>
        </div>
      </button>

      {/* Ref 2 minimalist '+' corner action */}
      <button
        type="button"
        className={`tile-add-btn ${inStack ? 'tile-add-btn--added' : ''}`}
        onClick={(event) => {
          event.stopPropagation()
          onToggleStack()
        }}
        aria-label={inStack ? `从游戏栈移除 ${project.name}` : `将 ${project.name} 收入游戏栈`}
        title={inStack ? '已在游戏栈中' : '收入游戏栈'}
      >
        {inStack ? <Check size={13} strokeWidth={2.2} /> : <Plus size={13} strokeWidth={2} />}
      </button>
    </article>
  )
}

function CreatorGrid({
  items,
  onOpen,
}: {
  items: Creator[]
  onOpen: (creator: Creator) => void
}) {
  if (!items.length) {
    return (
      <div className="empty-editorial">
        <p>没有匹配的创作者。</p>
      </div>
    )
  }

  return (
    <div className="specimen-grid">
      {items.map((creator) => (
        <article className="specimen-tile" key={creator.id}>
          <button
            type="button"
            className="specimen-tile__button"
            onClick={() => onOpen(creator)}
          >
            <div className="specimen-tile__top">
              <span className="specimen-tile__mark">{creator.mark}</span>
              <span className="micro-label">{creator.type}</span>
            </div>
            <div className="specimen-tile__body">
              <h3>{creator.name}</h3>
              <p>{creator.bio}</p>
            </div>
            <div className="specimen-tile__foot">
              <span>{creator.projectIds.length} 项目</span>
              <span>{creator.links.map((link) => link.label).join(' · ')}</span>
              <ArrowUpRight size={13} strokeWidth={1.6} />
            </div>
          </button>
        </article>
      ))}
    </div>
  )
}

function SkillGrid({
  items,
  onOpen,
}: {
  items: Skill[]
  onOpen: (skill: Skill) => void
}) {
  if (!items.length) {
    return (
      <div className="empty-editorial">
        <p>没有匹配的 Skill 路径。</p>
      </div>
    )
  }

  return (
    <div className="specimen-grid">
      {items.map((skill) => (
        <article className="specimen-tile" key={skill.id}>
          <button
            type="button"
            className="specimen-tile__button"
            onClick={() => onOpen(skill)}
          >
            <div className="specimen-tile__top">
              <span className="specimen-tile__tag">{skill.mark}</span>
              <span className="micro-label">{skill.projectIds.length} projects</span>
            </div>
            <div className="specimen-tile__body">
              <h3>{skill.name}</h3>
              <p>{skill.description}</p>
            </div>
            <div className="specimen-tile__foot">
              <span>{skill.tools.slice(0, 2).join(' · ')}</span>
              <ArrowUpRight size={13} strokeWidth={1.6} />
            </div>
          </button>
        </article>
      ))}
    </div>
  )
}

export default App
