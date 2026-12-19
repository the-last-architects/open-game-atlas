export type AtlasThemeId = 'field' | 'pastoral' | 'runner' | 'monument' | 'playdate'

export type AtlasTheme = {
  id: AtlasThemeId
  code: string
  label: string
  styleNote: string
  vars: Record<string, string>
}

export const atlasThemes: AtlasTheme[] = [
  {
    id: 'field',
    code: '01',
    label: 'Field',
    styleNote: 'Pastoral Print',
    vars: {
      '--paper': '#ffffff',
      '--paper-soft': '#fafaf9',
      '--tile': '#f5f5f4',
      '--tile-hover': '#efefec',
      '--ink': '#161615',
      '--ink-soft': '#52524e',
      '--ink-muted': '#969690',
      '--hairline': '#ebebea',
      '--hairline-strong': '#d8d8d4',
      '--accent': '#2f5ce5',
      '--accent-ink': '#ffffff',
      '--accent-soft': 'rgba(47, 92, 229, 0.08)',
      '--secondary': '#3b6130',
      '--cta-bg': '#141413',
      '--cta-ink': '#ffffff',
      '--stage-sky': '#f4f4f2',
      '--frame-glass': 'rgba(244, 244, 242, 0.78)',
      '--frame-border': 'rgba(255, 255, 255, 0.72)',
      '--bag-glass': 'rgba(250, 250, 249, 0.72)',
      '--bag-edge': 'rgba(22, 22, 21, 0.06)',
      '--radius-tile': '16px',
      '--radius-stage': '18px',
      '--radius-pill': '999px',
      '--poster-filter': 'contrast(1.06) saturate(0.92)',
    },
  },
  {
    id: 'pastoral',
    code: '02',
    label: 'Hyrule',
    styleNote: 'Open Field',
    vars: {
      '--paper': '#fbfaf5',
      '--paper-soft': '#f5f3ea',
      '--tile': '#f1efe6',
      '--tile-hover': '#eae6da',
      '--ink': '#1a2018',
      '--ink-soft': '#50594c',
      '--ink-muted': '#8f9689',
      '--hairline': '#e7e4d9',
      '--hairline-strong': '#d3cfc0',
      '--accent': '#2c683d',
      '--accent-ink': '#fbfaf5',
      '--accent-soft': 'rgba(44, 104, 61, 0.09)',
      '--secondary': '#b98229',
      '--cta-bg': '#1a2018',
      '--cta-ink': '#fbfaf5',
      '--stage-sky': '#f3f1e8',
      '--frame-glass': 'rgba(248, 246, 238, 0.80)',
      '--frame-border': 'rgba(255, 254, 249, 0.74)',
      '--bag-glass': 'rgba(248, 246, 238, 0.74)',
      '--bag-edge': 'rgba(26, 32, 24, 0.07)',
      '--radius-tile': '14px',
      '--radius-stage': '16px',
      '--radius-pill': '999px',
      '--poster-filter': 'contrast(1.05) saturate(0.88) sepia(0.08)',
    },
  },
  {
    id: 'runner',
    code: '03',
    label: 'Runner',
    styleNote: 'Swiss Kinetic',
    vars: {
      '--paper': '#ffffff',
      '--paper-soft': '#f8f9fa',
      '--tile': '#f3f4f6',
      '--tile-hover': '#ebedf0',
      '--ink': '#111214',
      '--ink-soft': '#4e5259',
      '--ink-muted': '#90959f',
      '--hairline': '#e9ebee',
      '--hairline-strong': '#d4d8df',
      '--accent': '#df3329',
      '--accent-ink': '#ffffff',
      '--accent-soft': 'rgba(223, 51, 41, 0.08)',
      '--secondary': '#1f5cd8',
      '--cta-bg': '#111214',
      '--cta-ink': '#ffffff',
      '--stage-sky': '#f5f6f8',
      '--frame-glass': 'rgba(250, 251, 252, 0.78)',
      '--frame-border': 'rgba(255, 255, 255, 0.78)',
      '--bag-glass': 'rgba(248, 249, 251, 0.72)',
      '--bag-edge': 'rgba(17, 18, 20, 0.06)',
      '--radius-tile': '10px',
      '--radius-stage': '12px',
      '--radius-pill': '999px',
      '--poster-filter': 'contrast(1.1) saturate(0.84)',
    },
  },
  {
    id: 'monument',
    code: '04',
    label: 'Monument',
    styleNote: 'Architectural Clay',
    vars: {
      '--paper': '#fcf9f5',
      '--paper-soft': '#f6f1eb',
      '--tile': '#f2ebe3',
      '--tile-hover': '#ebe1d6',
      '--ink': '#221c19',
      '--ink-soft': '#625750',
      '--ink-muted': '#9c8f86',
      '--hairline': '#eae0d6',
      '--hairline-strong': '#d8c9ba',
      '--accent': '#c45238',
      '--accent-ink': '#fffaf6',
      '--accent-soft': 'rgba(196, 82, 56, 0.09)',
      '--secondary': '#3b6472',
      '--cta-bg': '#221c19',
      '--cta-ink': '#fcf9f5',
      '--stage-sky': '#f6efe8',
      '--frame-glass': 'rgba(250, 244, 238, 0.80)',
      '--frame-border': 'rgba(255, 251, 247, 0.74)',
      '--bag-glass': 'rgba(250, 244, 238, 0.74)',
      '--bag-edge': 'rgba(34, 28, 25, 0.07)',
      '--radius-tile': '18px',
      '--radius-stage': '20px',
      '--radius-pill': '999px',
      '--poster-filter': 'contrast(1.04) saturate(0.9) sepia(0.1)',
    },
  },
  {
    id: 'playdate',
    code: '05',
    label: 'Studio',
    styleNote: 'Tactile Ink',
    vars: {
      '--paper': '#f9f9f7',
      '--paper-soft': '#f2f2ee',
      '--tile': '#eeeee9',
      '--tile-hover': '#e6e6df',
      '--ink': '#171714',
      '--ink-soft': '#53534b',
      '--ink-muted': '#8f8f84',
      '--hairline': '#e4e4dc',
      '--hairline-strong': '#cfcfc4',
      '--accent': '#c88c00',
      '--accent-ink': '#171714',
      '--accent-soft': 'rgba(200, 140, 0, 0.11)',
      '--secondary': '#2b59c3',
      '--cta-bg': '#171714',
      '--cta-ink': '#f9f9f7',
      '--stage-sky': '#f2f2ed',
      '--frame-glass': 'rgba(246, 246, 242, 0.80)',
      '--frame-border': 'rgba(255, 255, 252, 0.76)',
      '--bag-glass': 'rgba(246, 246, 242, 0.74)',
      '--bag-edge': 'rgba(23, 23, 20, 0.07)',
      '--radius-tile': '12px',
      '--radius-stage': '14px',
      '--radius-pill': '999px',
      '--poster-filter': 'contrast(1.08) saturate(0.86)',
    },
  },
]

const STORAGE_KEY = 'open-game-atlas-theme-v2'

export function pickAtlasTheme(): AtlasTheme {
  let previous = -1
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    if (raw !== null) previous = Number(raw)
  } catch {
    // Private browsing can disable session storage.
  }

  let index = Math.floor(Math.random() * atlasThemes.length)
  if (atlasThemes.length > 1 && index === previous) {
    index = (index + 1) % atlasThemes.length
  }

  try {
    window.sessionStorage.setItem(STORAGE_KEY, String(index))
  } catch {
    // Safe to ignore.
  }

  return atlasThemes[index]
}
