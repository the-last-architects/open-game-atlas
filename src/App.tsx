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
import { FloatingBagWidget } from './components/FloatingBagWidget'
import type { FlyingCover } from './components/FloatingBagWidget'
import { InspectorSheet } from './components/InspectorSheet'
import type { InspectorTarget } from './components/InspectorSheet'
import { categories, creators, deploymentOptions, projects, skills, technologyOptions } from './data/projects'
import { atlasThemes, pickAtlasTheme } from './themes'
import type { AtlasTheme } from './themes'
import type { CategoryId, Creator, Project, Skill } from './types'

type SortOption = 'relevance' | 'stars' | 'name'
type ActiveSection = 'projects' | 'creators' | 'skills'

const DEFAULT_STACK_IDS = ['godot', 'blender', 'kenney']
const MASONRY_RATIOS = ['4 / 5', '16 / 11', '3 / 4', '1 / 1', '5 / 4', '4 / 4.8', '4 / 3', '3 / 3.8']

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

  // Left and right sidebars BOTH start collapsed by default
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)
  const [stackIds, setStackIds] = useState<string[]>(DEFAULT_STACK_IDS)
  const [inspectorStack, setInspectorStack] = useState<InspectorTarget[]>([])
  const [copiedApi, setCopiedApi] = useState(false)

  // Dynamic bag animation states
  const [flyingItems, setFlyingItems] = useState<FlyingCover[]>([])
  const [bagPulseTick, setBagPulseTick] = useState(0)
  const [bagToast, setBagToast] = useState<string | null>(null)

  const searchRef = useRef<HTMLInputElement>(null)
  const bagButtonRef = useRef<HTMLButtonElement>(null)
  const flyCounterRef = useRef(0)
  const toastTimerRef = useRef<number | null>(null)

  const currentInspector = inspectorStack[inspectorStack.length - 1] ?? null
  const inspectorOpen = Boolean(currentInspector)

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
        if (bagOpen) {
          setBagOpen(false)
        } else if (inspectorStack.length > 0) {
          setInspectorStack([])
        } else if (mobileNavOpen) {
          setMobileNavOpen(false)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [bagOpen, inspectorStack.length, mobileNavOpen])

  const cycleTheme = () => {
    const currentIdx = atlasThemes.findIndex((item) => item.id === theme.id)
    setTheme(atlasThemes[(currentIdx + 1) % atlasThemes.length])
  }

  const stackProjects = useMemo(
    () =>
      stackIds
        .map((id) => projects.find((project) => project.id === id))
        .filter((project): project is Project => Boolean(project)),
    [stackIds],
  )

  const triggerBagFeedback = (project: Project, sourceEl?: HTMLElement | null, customToast?: string) => {
    const bagRect = bagButtonRef.current?.getBoundingClientRect()
    const sourceRect = sourceEl?.getBoundingClientRect()

    if (bagRect && sourceRect) {
      const fromX = sourceRect.left + sourceRect.width / 2 - 26
      const fromY = sourceRect.top + sourceRect.height / 2 - 26
      const toX = bagRect.left + bagRect.width / 2 - 26
      const toY = bagRect.top + bagRect.height / 2 - 26
      const key = ++flyCounterRef.current

      setFlyingItems((prev) => [
        ...prev,
        {
          key,
          cover: coverPath(project),
          accent: project.accent,
          fromX,
          fromY,
          dx: toX - fromX,
          dy: toY - fromY,
        },
      ])

      window.setTimeout(() => {
        setFlyingItems((prev) => prev.filter((item) => item.key !== key))
      }, 560)
    }

    window.setTimeout(() => {
      setBagPulseTick((prev) => prev + 1)
      setBagToast(customToast ?? `已加入 ${project.name}`)
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
      toastTimerRef.current = window.setTimeout(() => setBagToast(null), 2000)
    }, sourceRect && bagRect ? 290 : 0)
  }

  const toggleStack = (project: Project, sourceEl?: HTMLElement | null) => {
    const exists = stackIds.includes(project.id)
    if (exists) {
      setStackIds((prev) => prev.filter((id) => id !== project.id))
      return
    }
    setStackIds((prev) => [...prev, project.id])
    triggerBagFeedback(project, sourceEl)
  }

  const addManyToStack = (items: Project[], sourceEl?: HTMLElement | null) => {
    if (!items.length) return
    setStackIds((prev) => {
      const next = new Set(prev)
      for (const item of items) next.add(item.id)
      return Array.from(next)
    })
    triggerBagFeedback(items[0], sourceEl, `已加入 ${items.length} 个项目`)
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
  const showHeroPoster =
    activeSection === 'projects' && !query.trim() && activeCategory === 'all' && !technology && !deployment

  return (
    <div
      className={`studio-shell ${sidebarCollapsed ? 'studio-shell--left-collapsed' : ''} ${inspectorOpen ? 'studio-shell--detail-open' : ''}`}
      data-theme={theme.id}
      style={theme.vars as CSSProperties}
    >
      {/* Left minimalist sticky collapsible sidebar (default collapsed) */}
      <aside
        className={`nav-rail ${mobileNavOpen ? 'nav-rail--open' : ''} ${sidebarCollapsed ? 'nav-rail--collapsed' : ''}`}
        aria-label="主导航"
      >
        <div className="nav-rail__head">
          <a
            className="wordmark"
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              selectHome()
            }}
          >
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
            {sidebarCollapsed ? <PanelLeftOpen size={19} strokeWidth={1.6} /> : <PanelLeftClose size={19} strokeWidth={1.6} />}
          </button>

          <button
            type="button"
            className="quiet-icon-btn nav-rail__mobile-close"
            onClick={() => setMobileNavOpen(false)}
            aria-label="关闭导航"
          >
            <X size={20} strokeWidth={1.7} />
          </button>
        </div>

        <nav className="nav-tree">
          <button
            type="button"
            className={`nav-item ${activeSection === 'projects' && activeCategory === 'all' ? 'nav-item--active' : ''}`}
            onClick={selectHome}
            title={sidebarCollapsed ? 'Home' : undefined}
          >
            <span className="nav-item__icon"><Compass size={19} strokeWidth={1.7} /></span>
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
              <span className="nav-item__icon"><Layers size={19} strokeWidth={1.7} /></span>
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
            <span className="nav-item__icon"><Users size={19} strokeWidth={1.7} /></span>
            <span className="nav-item__label">Creators</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeSection === 'skills' ? 'nav-item--active' : ''}`}
            onClick={() => selectSection('skills')}
            title={sidebarCollapsed ? 'Skills' : undefined}
          >
            <span className="nav-item__icon"><Sparkles size={19} strokeWidth={1.7} /></span>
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
          <button
            type="button"
            className="theme-switcher"
            onClick={cycleTheme}
            title={`当前风格：${theme.label}（点击切换，刷新也会自动切换）`}
          >
            <span className="theme-switcher__dot" />
            {!sidebarCollapsed && (
              <span>
                {theme.code} · {theme.label}
              </span>
            )}
          </button>
          <a
            className="nav-foot-link"
            href="https://github.com/the-last-architects/open-game-atlas"
            target="_blank"
            rel="noreferrer"
            title="GitHub Repository"
          >
            <span>{sidebarCollapsed ? 'GH' : 'GitHub'}</span>
            <ArrowUpRight size={16} strokeWidth={1.6} />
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

      {/* Full-bleed Main Editorial Canvas */}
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
            <Menu size={21} strokeWidth={1.7} />
          </button>
          <a
            className="mobile-bar__brand"
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              selectHome()
            }}
          >
            open game atlas<span>::</span>
          </a>
          <span className="mobile-bar__spacer" aria-hidden="true" />
        </header>

        <main className="studio-stream">
          {/* Full-bleed Viewport Hero Poster (Ref 1) */}
          {showHeroPoster && (
            <FeaturedStage
              projects={featuredProjects}
              coverPath={coverPath}
              stackIds={stackIds}
              onOpenProject={(project) => openInspector({ kind: 'project', item: project })}
              onToggleStack={toggleStack}
            />
          )}

          {/* Full-bleed Pinterest Wall Catalog / Creators / Skills */}
          <section className="catalog-section" id="catalog" aria-labelledby="catalog-heading">
            <div className="catalog-topbar">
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

              <div className="search-strip" role="search">
                <Search size={18} strokeWidth={1.7} aria-hidden="true" />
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
                    <X size={17} />
                  </button>
                ) : (
                  <span className="search-kbd">⌘K</span>
                )}
              </div>

              {activeSection === 'projects' && (
                <div className="catalog-head__right">
                  {hasActiveFilters && (
                    <button type="button" className="text-muted-btn" onClick={clearFilters}>
                      清除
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
                  <button type="button" className="filter-tag" onClick={() => setTechnology(null)}>
                    <span>{technology}</span>
                    <X size={15} />
                  </button>
                )}
                {deployment && (
                  <button type="button" className="filter-tag" onClick={() => setDeployment(null)}>
                    <span>{deploymentOptions.find((o) => o.id === deployment)?.label}</span>
                    <X size={15} />
                  </button>
                )}
              </div>
            )}

            {activeSection === 'projects' ? (
              filteredProjects.length > 0 ? (
                <div className="pinterest-wall">
                  {filteredProjects.map((project, index) => (
                    <PinterestCard
                      key={project.id}
                      project={project}
                      aspectRatio={MASONRY_RATIOS[index % MASONRY_RATIOS.length]}
                      inStack={stackIds.includes(project.id)}
                      selected={
                        currentInspector?.kind === 'project' && currentInspector.item.id === project.id
                      }
                      onOpen={() => openInspector({ kind: 'project', item: project })}
                      onToggleStack={(el) => toggleStack(project, el)}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-editorial">
                  <p>没有找到匹配的开源项目。</p>
                  <button type="button" className="pill-cta" onClick={clearFilters}>
                    重置全部条件
                  </button>
                </div>
              )
            ) : activeSection === 'creators' ? (
              <CreatorGrid
                items={filteredCreators}
                selectedId={currentInspector?.kind === 'creator' ? currentInspector.item.id : null}
                onOpen={(creator) => openInspector({ kind: 'creator', item: creator })}
              />
            ) : (
              <SkillGrid
                items={filteredSkills}
                selectedId={currentInspector?.kind === 'skill' ? currentInspector.item.id : null}
                onOpen={(skill) => openInspector({ kind: 'skill', item: skill })}
              />
            )}
          </section>

          {/* Quiet editorial Open Data & MCP footer */}
          <footer className="editorial-footer" id="open-data">
            <div className="editorial-footer__lead">
              <h2 className="editorial-heading">open data &amp; mcp</h2>
              <p>同一份开放目录，供人浏览，也供 AI Agent 通过 JSON 或 MCP 直接检索。</p>
            </div>
            <div className="editorial-footer__links">
              <a href={publicPath('api/projects.json')} target="_blank" rel="noreferrer">
                projects.json <ArrowUpRight size={16} />
              </a>
              <a href={publicPath('llms.txt')} target="_blank" rel="noreferrer">
                llms.txt <ArrowUpRight size={16} />
              </a>
              <a href={publicPath('mcp.json')} target="_blank" rel="noreferrer">
                mcp.json <ArrowUpRight size={16} />
              </a>
              <button type="button" onClick={copyApiEndpoint}>
                {copiedApi ? '已复制 API' : '复制 API'}
              </button>
            </div>
          </footer>
        </main>
      </div>

      {/* Right Wide Collapsible Project Detail Preview Sidebar (default collapsed) */}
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

      {/* Bottom-Right Floating Frosted Shopping Bag with Flying Add Animation */}
      <FloatingBagWidget
        items={stackProjects}
        open={bagOpen}
        inspectorOpen={inspectorOpen}
        pulseTick={bagPulseTick}
        toastLabel={bagToast}
        flyingItems={flyingItems}
        bagButtonRef={bagButtonRef}
        coverPath={coverPath}
        publicPath={publicPath}
        onToggleOpen={() => setBagOpen((prev) => !prev)}
        onClose={() => setBagOpen(false)}
        onRemove={(id) => setStackIds((prev) => prev.filter((item) => item !== id))}
        onOpenProject={(project) => openInspector({ kind: 'project', item: project })}
        onClear={() => setStackIds([])}
      />
    </div>
  )
}

function PinterestCard({
  project,
  aspectRatio,
  inStack,
  selected,
  onOpen,
  onToggleStack,
}: {
  project: Project
  aspectRatio: string
  inStack: boolean
  selected: boolean
  onOpen: () => void
  onToggleStack: (el: HTMLElement | null) => void
}) {
  return (
    <article
      className={`pin-card ${selected ? 'pin-card--selected' : ''}`}
      style={{ '--tile-accent': project.accent } as CSSProperties}
    >
      <button
        type="button"
        className="pin-card__surface"
        onClick={onOpen}
        aria-label={`预览 ${project.name} 详情`}
      >
        <div className="pin-card__media" style={{ aspectRatio }}>
          <img src={coverPath(project)} alt={project.name} loading="lazy" />
          <div className="pin-card__tint" aria-hidden="true" />

          {/* Desktop hover smooth editorial title fade-in */}
          <div className="pin-card__hover">
            <span className="pin-card__cat">{project.categoryLabel}</span>
            <h3>{project.name}</h3>
            <p>{project.tagline}</p>
          </div>
        </div>

        {/* Mobile / touch visible caption */}
        <div className="pin-card__caption">
          <strong>{project.name}</strong>
          <span>{project.categoryLabel}</span>
        </div>
      </button>

      {/* Tactile '+' corner button triggering fly-to-bag animation */}
      <button
        type="button"
        className={`tile-add-btn ${inStack ? 'tile-add-btn--added' : ''}`}
        onClick={(event) => {
          event.stopPropagation()
          onToggleStack(event.currentTarget)
        }}
        aria-label={inStack ? `从购物袋移除 ${project.name}` : `将 ${project.name} 加入购物袋`}
        title={inStack ? '已在购物袋中' : '加入购物袋'}
      >
        {inStack ? <Check size={17} strokeWidth={2.2} /> : <Plus size={17} strokeWidth={2} />}
      </button>
    </article>
  )
}

function CreatorGrid({
  items,
  selectedId,
  onOpen,
}: {
  items: Creator[]
  selectedId: string | null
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
        <article
          className={`specimen-tile ${selectedId === creator.id ? 'specimen-tile--selected' : ''}`}
          key={creator.id}
        >
          <button type="button" className="specimen-tile__button" onClick={() => onOpen(creator)}>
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
              <ArrowUpRight size={17} strokeWidth={1.6} />
            </div>
          </button>
        </article>
      ))}
    </div>
  )
}

function SkillGrid({
  items,
  selectedId,
  onOpen,
}: {
  items: Skill[]
  selectedId: string | null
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
        <article
          className={`specimen-tile ${selectedId === skill.id ? 'specimen-tile--selected' : ''}`}
          key={skill.id}
        >
          <button type="button" className="specimen-tile__button" onClick={() => onOpen(skill)}>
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
              <ArrowUpRight size={17} strokeWidth={1.6} />
            </div>
          </button>
        </article>
      ))}
    </div>
  )
}

export default App
