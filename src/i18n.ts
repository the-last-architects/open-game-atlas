import type { CategoryId } from './types'

export type Locale = 'en' | 'zh'

const STORAGE_KEY = 'open-game-atlas-locale'

export function resolveInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en'

  const params = new URLSearchParams(window.location.search)
  const fromQuery = params.get('lang')?.toLowerCase()
  if (fromQuery === 'en' || fromQuery === 'zh') return fromQuery

  const docDefault = document.documentElement.dataset.defaultLocale
  if (docDefault === 'en' || docDefault === 'zh') {
    if (window.location.pathname.includes('/en')) return 'en'
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'zh') return saved
  } catch {
    // Ignore storage access errors in private browsing.
  }

  if (docDefault === 'en' || docDefault === 'zh') return docDefault
  return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

export function persistLocale(locale: Locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // Safe to ignore.
  }
  document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN'
  document.title =
    locale === 'en'
      ? 'open game atlas:: — Open-Source Game Dev Directory'
      : 'open game atlas:: — 开源游戏开发图鉴'
  const metaDesc = document.querySelector('meta[name="description"]')
  if (metaDesc) {
    metaDesc.setAttribute(
      'content',
      locale === 'en'
        ? 'Open Game Atlas — a curated, human- and AI-friendly directory of open-source game engines, tools, assets, shaders, creators, and skills.'
        : 'Open Game Atlas — 面向创作者与 AI 的开源游戏开发项目图鉴。',
    )
  }
}

export const categoryLabels: Record<Locale, Record<'all' | CategoryId, string>> = {
  zh: {
    all: '全部项目',
    engines: '游戏引擎',
    tools: '创作工具',
    assets: '资产资源',
    worlds: '世界与模拟',
    infra: '联机与基础设施',
    ai: 'AI 工作流',
  },
  en: {
    all: 'All Projects',
    engines: 'Game Engines',
    tools: 'Creation Tools',
    assets: 'Assets & Refs',
    worlds: 'Worlds & Shaders',
    infra: 'Infra & Pipeline',
    ai: 'AI Workflows',
  },
}

export const deploymentLabels: Record<Locale, Record<string, string>> = {
  zh: {
    web: 'Web / 浏览器',
    desktop: '桌面端',
    mobile: '移动端',
    server: '服务器',
  },
  en: {
    web: 'Web / Browser',
    desktop: 'Desktop',
    mobile: 'Mobile',
    server: 'Server / CLI',
  },
}

export const technologyLabels: Record<Locale, Record<string, string>> = {
  zh: {},
  en: {
    程序化: 'Procedural',
    多人: 'Multiplayer',
    体素: 'Voxel',
    事件系统: 'Event System',
    工作流: 'Workflows',
    角色: 'Characters',
  },
}

export const creatorLinkLabelsEn: Record<string, string> = {
  主页: 'Website',
  资源长文: 'Resource Guide',
}

export function translateTech(tech: string, locale: Locale): string {
  return technologyLabels[locale][tech] ?? tech
}

export type UIMessages = {
  navAria: string
  home: string
  catalog: string
  creators: string
  skills: string
  filters: string
  tech: string
  target: string
  expandSidebar: string
  collapseSidebar: string
  openMenu: string
  closeNav: string
  themeTitle: (label: string) => string
  switchLangLabel: string
  switchLangTitle: string
  searchPlaceholder: string
  searchAria: string
  clearSearch: string
  clearFilters: string
  sortAria: string
  sortRelevance: string
  sortStars: string
  sortName: string
  emptyProjects: string
  resetAll: string
  emptyCreators: string
  emptySkills: string
  projectCountUnit: string
  projectsUnitUpper: string
  footerLead: string
  copyApi: string
  copiedApi: string
  posterAria: string
  posterLeadMain: string
  posterLeadSub: string
  posterNavAria: string
  prevFeatured: string
  nextFeatured: string
  posterRailAria: string
  viewDetailsOf: (name: string) => string
  previewInRight: string
  inBag: string
  addToBag: string
  nextExhibit: string
  nextExhibitTitle: string
  removeFromBagOf: (name: string) => string
  addToBagOf: (name: string) => string
  addedToBagToast: (name: string) => string
  addedManyToast: (count: number) => string
  bagOpenAria: (count: number) => string
  bagLabel: string
  closeBag: string
  bagDialogAria: string
  stackMetric: (categories: number, count: number) => string
  stackMetricEmpty: string
  exportBtn: string
  canvasBtn: string
  backToCanvas: string
  clearBag: string
  exportIntro: (count: number) => string
  copyPromptTitle: string
  copyPromptSub: string
  copyJsonTitle: string
  copyJsonSub: string
  llmsTitle: string
  llmsSub: string
  apiTitle: string
  apiSub: string
  launchHeading: string
  vesselAria: string
  vesselEmptyPrefix: string
  vesselEmptySuffix: string
  selectedItemsAria: string
  promptHeader: string
  detailAria: string
  closeDetail: string
  collapseDetail: string
  back: string
  highlightsHeading: string
  showcasesHeading: string
  showcasesEmpty: string
  creatorsHeading: string
  skillsHeading: string
  useCasesHeading: string
  techPlatformsHeading: string
  startDeployHeading: string
  officialDocsTitle: string
  officialDocsSub: string
  copySetupTitle: string
  copy: string
  copied: string
  relatedProjectsHeading: string
  publicGamesHeading: string
  publicWorksHeading: string
  addAllToBag: (count: number) => string
  pathToolsHeading: string
  relatedCreatorsHeading: string
  launchLabels: {
    codespaces: { label: string; description: string }
    vercel: { label: string; description: string }
    repository: { label: string; assetLabel: string; description: string }
    browser: { label: string; description: string }
  }
}

export const messages: Record<Locale, UIMessages> = {
  zh: {
    navAria: '主导航',
    home: 'Home',
    catalog: 'Catalog',
    creators: 'Creators',
    skills: 'Skills',
    filters: 'Filters',
    tech: 'Tech',
    target: 'Target',
    expandSidebar: '展开侧边栏',
    collapseSidebar: '收起侧边栏',
    openMenu: '打开菜单',
    closeNav: '关闭导航',
    themeTitle: (label) => `当前风格：${label}（点击切换，刷新也会自动切换）`,
    switchLangLabel: 'EN',
    switchLangTitle: 'Switch to English',
    searchPlaceholder: '搜索开源引擎、3D 技术、创作者或 Skill…',
    searchAria: '搜索项目',
    clearSearch: '清除搜索',
    clearFilters: '清除',
    sortAria: '排序方式',
    sortRelevance: '精选优先',
    sortStars: '社区热度',
    sortName: '名称 A–Z',
    emptyProjects: '没有找到匹配的开源项目。',
    resetAll: '重置全部条件',
    emptyCreators: '没有匹配的创作者。',
    emptySkills: '没有匹配的 Skill 路径。',
    projectCountUnit: '项目',
    projectsUnitUpper: 'projects',
    footerLead: '同一份开放目录，供人浏览，也供 AI Agent 通过 JSON 或 MCP 直接检索。',
    copyApi: '复制 API',
    copiedApi: '已复制 API',
    posterAria: '精选项目展陈',
    posterLeadMain: '好项目，组成好游戏',
    posterLeadSub: 'Open-source building blocks for worlds worth playing.',
    posterNavAria: '切换精选项目',
    prevFeatured: '上一个精选项目',
    nextFeatured: '下一个精选项目',
    posterRailAria: '精选项目横向展台',
    viewDetailsOf: (name) => `预览 ${name} 详情`,
    previewInRight: '右侧预览详情',
    inBag: '已在购物袋',
    addToBag: '加入购物袋',
    nextExhibit: '切换到下一件展品',
    nextExhibitTitle: '点击切换下一件精选',
    removeFromBagOf: (name) => `从购物袋移除 ${name}`,
    addToBagOf: (name) => `将 ${name} 加入购物袋`,
    addedToBagToast: (name) => `已加入 ${name}`,
    addedManyToast: (count) => `已加入 ${count} 个项目`,
    bagOpenAria: (count) => `打开游戏栈购物袋，当前 ${count} 项`,
    bagLabel: 'bag',
    closeBag: '关闭购物袋',
    bagDialogAria: '游戏栈购物袋',
    stackMetric: (categories, count) => `${categories} 类 · ${count} 项`,
    stackMetricEmpty: '0 项',
    exportBtn: 'export',
    canvasBtn: 'canvas',
    backToCanvas: '返回栈画布',
    clearBag: '清空',
    exportIntro: (count) => `将当前 ${count} 个项目一键交给 AI 代理、MCP 客户端，或直接启动云端环境。`,
    copyPromptTitle: '复制 AI / Agent 提示词',
    copyPromptSub: '适用于 OpenCode / Claude / Cursor',
    copyJsonTitle: '复制 Stack JSON',
    copyJsonSub: '结构化清单与仓库入口',
    llmsTitle: 'llms.txt 索引',
    llmsSub: '面向 LLM 的轻量目录入口',
    apiTitle: 'Catalog JSON API',
    apiSub: '全量项目 · 创作者 · Skills · Showcases',
    launchHeading: '一键启动入口',
    vesselAria: '已选项目视觉袋',
    vesselEmptyPrefix: '点击目录卡片上的',
    vesselEmptySuffix: '组合你的开源游戏栈',
    selectedItemsAria: '当前已选项目',
    promptHeader: '请基于以下从 Open Game Atlas 选择的开源游戏开发栈帮我规划并搭建项目骨架：',
    detailAria: '项目详情预览',
    closeDetail: '收起详情预览',
    collapseDetail: '收起右侧预览栏 (Esc)',
    back: '返回',
    highlightsHeading: 'Highlights',
    showcasesHeading: '使用了这个项目构建的游戏 / 案例',
    showcasesEmpty: '公开游戏与案例正在收录。',
    creatorsHeading: '创作者',
    skillsHeading: '所属 Skill 路径',
    useCasesHeading: '适用场景',
    techPlatformsHeading: '技术与平台',
    startDeployHeading: '开始与一键部署',
    officialDocsTitle: '官方文档',
    officialDocsSub: 'API 参考与入门指南',
    copySetupTitle: '点击复制安装命令',
    copy: '复制',
    copied: '已复制',
    relatedProjectsHeading: '关联开源项目',
    publicGamesHeading: '使用其项目构建的公开游戏',
    publicWorksHeading: '代表作品与入口',
    addAllToBag: (count) => `整套加入购物袋 (${count})`,
    pathToolsHeading: '路径工具',
    relatedCreatorsHeading: '相关创作者',
    launchLabels: {
      codespaces: { label: 'Codespaces', description: '在浏览器中打开开发环境' },
      vercel: { label: 'Deploy to Vercel', description: '直接部署一个 Web 预览' },
      repository: { label: '打开源码', assetLabel: '打开资源库', description: '查看项目与版本信息' },
      browser: { label: '项目主页', description: '查看在线预览与下载入口' },
    },
  },
  en: {
    navAria: 'Primary navigation',
    home: 'Home',
    catalog: 'Catalog',
    creators: 'Creators',
    skills: 'Skills',
    filters: 'Filters',
    tech: 'Tech',
    target: 'Target',
    expandSidebar: 'Expand sidebar',
    collapseSidebar: 'Collapse sidebar',
    openMenu: 'Open menu',
    closeNav: 'Close navigation',
    themeTitle: (label) => `Style: ${label} (click to switch; rotates on refresh)`,
    switchLangLabel: '中文',
    switchLangTitle: '切换为中文',
    searchPlaceholder: 'Search engines, 3D tech, shaders, creators, or skills…',
    searchAria: 'Search projects',
    clearSearch: 'Clear search',
    clearFilters: 'Clear',
    sortAria: 'Sort projects',
    sortRelevance: 'Featured',
    sortStars: 'Popularity',
    sortName: 'Name A–Z',
    emptyProjects: 'No matching open-source projects found.',
    resetAll: 'Reset filters',
    emptyCreators: 'No matching creators found.',
    emptySkills: 'No matching skill paths found.',
    projectCountUnit: 'projects',
    projectsUnitUpper: 'projects',
    footerLead: 'One open directory built for humans to browse and AI agents to query via JSON or MCP.',
    copyApi: 'Copy API',
    copiedApi: 'API Copied',
    posterAria: 'Featured exhibition',
    posterLeadMain: 'Open-source building blocks for worlds worth playing.',
    posterLeadSub: 'Curated engines, shaders, assets & workflows.',
    posterNavAria: 'Switch featured project',
    prevFeatured: 'Previous featured project',
    nextFeatured: 'Next featured project',
    posterRailAria: 'Featured projects horizontal showcase',
    viewDetailsOf: (name) => `Preview ${name}`,
    previewInRight: 'Open preview',
    inBag: 'In bag',
    addToBag: 'Add to bag',
    nextExhibit: 'Next featured project',
    nextExhibitTitle: 'Click for next featured exhibit',
    removeFromBagOf: (name) => `Remove ${name} from bag`,
    addToBagOf: (name) => `Add ${name} to bag`,
    addedToBagToast: (name) => `Added ${name}`,
    addedManyToast: (count) => `Added ${count} projects`,
    bagOpenAria: (count) => `Open stack bag (${count} items)`,
    bagLabel: 'bag',
    closeBag: 'Close bag',
    bagDialogAria: 'Game stack bag',
    stackMetric: (categories, count) => `${categories} cats · ${count} items`,
    stackMetricEmpty: '0 items',
    exportBtn: 'export',
    canvasBtn: 'canvas',
    backToCanvas: 'Back to bag',
    clearBag: 'Clear',
    exportIntro: (count) =>
      `Send these ${count} picks directly to your AI coding agent, MCP client, or one-click cloud environment.`,
    copyPromptTitle: 'Copy AI / Agent Prompt',
    copyPromptSub: 'Ready for OpenCode, Claude Code, or Cursor',
    copyJsonTitle: 'Copy Stack JSON',
    copyJsonSub: 'Structured manifest & repository links',
    llmsTitle: 'llms.txt Index',
    llmsSub: 'Lightweight catalog entrypoint for LLMs',
    apiTitle: 'Catalog JSON API',
    apiSub: 'Full projects, creators, skills & showcases',
    launchHeading: 'Quick launch',
    vesselAria: 'Selected stack preview bag',
    vesselEmptyPrefix: 'Click',
    vesselEmptySuffix: 'on any card to build your game stack',
    selectedItemsAria: 'Selected stack items',
    promptHeader:
      'Plan and scaffold a game project architecture using this open-source stack selected from Open Game Atlas:',
    detailAria: 'Project preview pane',
    closeDetail: 'Close preview',
    collapseDetail: 'Collapse preview pane (Esc)',
    back: 'Back',
    highlightsHeading: 'Highlights',
    showcasesHeading: 'Games & Showcases built with this',
    showcasesEmpty: 'Public showcases are being curated.',
    creatorsHeading: 'Creators',
    skillsHeading: 'Skill Paths',
    useCasesHeading: 'Good For',
    techPlatformsHeading: 'Tech & Platforms',
    startDeployHeading: 'Start & One-Click Deploy',
    officialDocsTitle: 'Official Documentation',
    officialDocsSub: 'API reference and getting-started guides',
    copySetupTitle: 'Click to copy setup command',
    copy: 'Copy',
    copied: 'Copied',
    relatedProjectsHeading: 'Related Open-Source Projects',
    publicGamesHeading: 'Public Games Built With Their Projects',
    publicWorksHeading: 'Notable Works & Links',
    addAllToBag: (count) => `Add entire stack to bag (${count})`,
    pathToolsHeading: 'Tools in This Path',
    relatedCreatorsHeading: 'Related Creators',
    launchLabels: {
      codespaces: { label: 'Codespaces', description: 'Open a browser dev environment' },
      vercel: { label: 'Deploy to Vercel', description: 'Launch an instant web preview' },
      repository: {
        label: 'Open Source',
        assetLabel: 'Open Asset Library',
        description: 'View source code and releases',
      },
      browser: { label: 'Homepage', description: 'View live previews and downloads' },
    },
  },
}
