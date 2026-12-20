import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Check, Copy, X } from 'lucide-react'
import { messages } from '../i18n'
import type { Locale } from '../i18n'
import { getLaunchOptions } from '../lib/project-actions'
import type { Project } from '../types'

type FrostedStackPanelProps = {
  locale: Locale
  items: Project[]
  coverPath: (project: Project) => string
  publicPath: (path: string) => string
  onRemove: (projectId: string) => void
  onOpenProject: (project: Project) => void
  onClear: () => void
  onCloseSheet?: () => void
}

const BAG_SLOTS = [
  { x: '-26%', y: '10%', rotate: '-10deg', scale: 0.96, z: 1 },
  { x: '16%', y: '-14%', rotate: '7deg', scale: 1.02, z: 2 },
  { x: '24%', y: '20%', rotate: '12deg', scale: 0.92, z: 3 },
  { x: '-6%', y: '24%', rotate: '-4deg', scale: 0.9, z: 2 },
  { x: '-22%', y: '-10%', rotate: '-14deg', scale: 0.86, z: 1 },
]

export function FrostedStackPanel({
  locale,
  items,
  coverPath,
  publicPath,
  onRemove,
  onOpenProject,
  onClear,
  onCloseSheet,
}: FrostedStackPanelProps) {
  const [exportOpen, setExportOpen] = useState(false)
  const [copiedMode, setCopiedMode] = useState<'prompt' | 'json' | null>(null)
  const t = messages[locale]

  const uniqueCategories = new Set(items.map((item) => item.category)).size
  const summaryLabel = items.length ? t.stackMetric(uniqueCategories, items.length) : t.stackMetricEmpty
  const apiPath = locale === 'en' ? 'api/projects.en.json' : 'api/projects.json'

  const buildPrompt = () => {
    const lines = [
      t.promptHeader,
      '',
      ...items.map(
        (item, index) =>
          `${index + 1}. ${item.name} (${item.categoryLabel} / ${item.license}) — ${item.tagline}\n   Repo: ${item.repository}\n   Setup: ${item.setup}`,
      ),
      '',
      `Catalog API: ${window.location.origin}${publicPath(apiPath)}`,
    ]
    return lines.join('\n')
  }

  const buildJson = () =>
    JSON.stringify(
      {
        source: 'open-game-atlas',
        locale,
        count: items.length,
        stack: items.map((item) => ({
          id: item.id,
          name: item.name,
          category: item.category,
          license: item.license,
          repository: item.repository,
          setup: item.setup,
        })),
      },
      null,
      2,
    )

  const copyPayload = async (mode: 'prompt' | 'json') => {
    const text = mode === 'prompt' ? buildPrompt() : buildJson()
    await navigator.clipboard?.writeText(text)
    setCopiedMode(mode)
    window.setTimeout(() => setCopiedMode(null), 1800)
  }

  return (
    <div className="stack-panel">
      <div className="stack-panel__top">
        <div className="stack-panel__title-group">
          {onCloseSheet && (
            <button
              type="button"
              className="quiet-icon-btn stack-panel__close"
              onClick={onCloseSheet}
              aria-label={t.closeBag}
            >
              <X size={20} strokeWidth={1.7} />
            </button>
          )}
          <h2 className="editorial-heading">
            stack <span>({items.length})</span>
          </h2>
        </div>

        <div className="stack-panel__summary">
          <strong className="stack-panel__metric">{summaryLabel}</strong>
          <button
            type="button"
            className="pill-cta"
            disabled={!items.length}
            onClick={() => setExportOpen((prev) => !prev)}
          >
            {exportOpen ? t.canvasBtn : t.exportBtn}
          </button>
        </div>
      </div>

      {exportOpen ? (
        <div className="stack-export">
          <div className="stack-export__bar">
            <button type="button" className="text-back" onClick={() => setExportOpen(false)}>
              <ArrowLeft size={16} strokeWidth={1.8} />
              <span>{t.backToCanvas}</span>
            </button>
            {items.length > 0 && (
              <button type="button" className="text-muted-btn" onClick={onClear}>
                {t.clearBag}
              </button>
            )}
          </div>

          <p className="stack-export__intro">{t.exportIntro(items.length)}</p>

          <div className="stack-export__actions">
            <button type="button" className="export-row" onClick={() => copyPayload('prompt')}>
              <span>
                <strong>{t.copyPromptTitle}</strong>
                <small>{t.copyPromptSub}</small>
              </span>
              {copiedMode === 'prompt' ? <Check size={18} /> : <Copy size={18} />}
            </button>
            <button type="button" className="export-row" onClick={() => copyPayload('json')}>
              <span>
                <strong>{t.copyJsonTitle}</strong>
                <small>{t.copyJsonSub}</small>
              </span>
              {copiedMode === 'json' ? <Check size={18} /> : <Copy size={18} />}
            </button>
            <a
              className="export-row"
              href={publicPath('llms.txt')}
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <strong>{t.llmsTitle}</strong>
                <small>{t.llmsSub}</small>
              </span>
              <ArrowUpRight size={18} />
            </a>
            <a
              className="export-row"
              href={publicPath(apiPath)}
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <strong>{t.apiTitle}</strong>
                <small>{t.apiSub}</small>
              </span>
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="stack-export__launches">
            <span className="micro-label">{t.launchHeading}</span>
            {items.map((item) => {
              const primaryLaunch = getLaunchOptions(item, locale)[0]
              return (
                <div className="stack-launch-row" key={item.id}>
                  <button
                    type="button"
                    className="stack-launch-row__name"
                    onClick={() => onOpenProject(item)}
                  >
                    {item.name}
                  </button>
                  {primaryLaunch && (
                    <a
                      className="stack-launch-row__link"
                      href={primaryLaunch.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>{primaryLaunch.label}</span>
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <>
          <div className="frosted-vessel" aria-label={t.vesselAria}>
            <div className="frosted-vessel__stage">
              <div className="frosted-vessel__contents">
                {items.slice(0, 5).map((item, idx) => {
                  const slot = BAG_SLOTS[idx % BAG_SLOTS.length]
                  return (
                    <div
                      key={item.id}
                      className="vessel-item"
                      style={{
                        transform: `translate(${slot.x}, ${slot.y}) rotate(${slot.rotate}) scale(${slot.scale})`,
                        zIndex: slot.z,
                        backgroundColor: item.accent,
                      }}
                    >
                      <img src={coverPath(item)} alt="" aria-hidden="true" />
                    </div>
                  )
                })}
              </div>

              <div className="frosted-vessel__bag" aria-hidden="true">
                <div className="frosted-vessel__sheen" />
              </div>

              {!items.length && (
                <p className="frosted-vessel__empty">
                  {t.vesselEmptyPrefix} <strong>+</strong>
                  <br />
                  {t.vesselEmptySuffix}
                </p>
              )}
            </div>
          </div>

          <div className="stack-chips" aria-label={t.selectedItemsAria}>
            {items.map((item) => (
              <div className="stack-chip" key={item.id}>
                <button
                  type="button"
                  className="stack-chip__remove"
                  onClick={() => onRemove(item.id)}
                  aria-label={t.removeFromBagOf(item.name)}
                >
                  <X size={14} strokeWidth={2} />
                </button>
                <button
                  type="button"
                  className="stack-chip__body"
                  onClick={() => onOpenProject(item)}
                >
                  <span
                    className="stack-chip__thumb"
                    style={{ backgroundImage: `url("${coverPath(item)}")` }}
                  />
                  <span className="stack-chip__name">{item.name}</span>
                  <span className="stack-chip__meta">
                    <span>{item.license}</span>
                    <span>{item.categoryLabel}</span>
                  </span>
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
