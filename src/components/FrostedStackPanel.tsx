import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Check, Copy, X } from 'lucide-react'
import { getLaunchOptions } from '../lib/project-actions'
import type { Project } from '../types'

type FrostedStackPanelProps = {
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

  const uniqueCategories = new Set(items.map((item) => item.category)).size
  const summaryLabel = items.length
    ? `${uniqueCategories} 类 · ${items.length} 项`
    : '0 项'

  const buildPrompt = () => {
    const lines = [
      '请基于以下从 Open Game Atlas 选择的开源游戏开发栈帮我规划并搭建项目骨架：',
      '',
      ...items.map(
        (item, index) =>
          `${index + 1}. ${item.name} (${item.categoryLabel} / ${item.license}) — ${item.tagline}\n   Repo: ${item.repository}\n   Setup: ${item.setup}`,
      ),
      '',
      `Catalog API: ${window.location.origin}${publicPath('api/projects.json')}`,
    ]
    return lines.join('\n')
  }

  const buildJson = () =>
    JSON.stringify(
      {
        source: 'open-game-atlas',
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
              aria-label="关闭游戏栈"
            >
              <X size={16} strokeWidth={1.7} />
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
            {exportOpen ? 'canvas' : 'export'}
          </button>
        </div>
      </div>

      {exportOpen ? (
        <div className="stack-export">
          <div className="stack-export__bar">
            <button type="button" className="text-back" onClick={() => setExportOpen(false)}>
              <ArrowLeft size={13} strokeWidth={1.8} />
              <span>返回栈画布</span>
            </button>
            {items.length > 0 && (
              <button type="button" className="text-muted-btn" onClick={onClear}>
                清空
              </button>
            )}
          </div>

          <p className="stack-export__intro">
            将当前 {items.length} 个项目一键交给 AI 代理、MCP 客户端，或直接启动云端环境。
          </p>

          <div className="stack-export__actions">
            <button type="button" className="export-row" onClick={() => copyPayload('prompt')}>
              <span>
                <strong>复制 AI / Agent 提示词</strong>
                <small>适用于 OpenCode / Claude / Cursor</small>
              </span>
              {copiedMode === 'prompt' ? <Check size={14} /> : <Copy size={14} />}
            </button>
            <button type="button" className="export-row" onClick={() => copyPayload('json')}>
              <span>
                <strong>复制 Stack JSON</strong>
                <small>结构化清单与仓库入口</small>
              </span>
              {copiedMode === 'json' ? <Check size={14} /> : <Copy size={14} />}
            </button>
            <a
              className="export-row"
              href={publicPath('llms.txt')}
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <strong>llms.txt 索引</strong>
                <small>面向 LLM 的轻量目录入口</small>
              </span>
              <ArrowUpRight size={14} />
            </a>
            <a
              className="export-row"
              href={publicPath('api/projects.json')}
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <strong>Catalog JSON API</strong>
                <small>27 项目 · 创作者 · Skills · Showcases</small>
              </span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="stack-export__launches">
            <span className="micro-label">一键启动入口</span>
            {items.map((item) => {
              const primaryLaunch = getLaunchOptions(item)[0]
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
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <>
          {/* Iconic translucent frosted vessel inspired by Ref 2 */}
          <div className="frosted-vessel" aria-label="已选项目视觉袋">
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

              {/* Translucent matte carrier bag shell with cutout handles */}
              <div className="frosted-vessel__bag" aria-hidden="true">
                <div className="frosted-vessel__sheen" />
              </div>

              {!items.length && (
                <p className="frosted-vessel__empty">
                  点击目录卡片上的 <strong>+</strong>
                  <br />
                  组合你的开源游戏栈
                </p>
              )}
            </div>
          </div>

          {/* Crisp bottom miniature specimen chips (mirrors Ref 2's bottom row) */}
          <div className="stack-chips" aria-label="当前已选项目">
            {items.map((item) => (
              <div className="stack-chip" key={item.id}>
                <button
                  type="button"
                  className="stack-chip__remove"
                  onClick={() => onRemove(item.id)}
                  aria-label={`从游戏栈移除 ${item.name}`}
                >
                  <X size={11} strokeWidth={2} />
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
