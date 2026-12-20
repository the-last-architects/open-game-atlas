import type { CSSProperties, RefObject } from 'react'
import { FrostedStackPanel } from './FrostedStackPanel'
import type { Project } from '../types'

export type FlyingCover = {
  key: number
  cover: string
  accent: string
  fromX: number
  fromY: number
  dx: number
  dy: number
}

type FloatingBagWidgetProps = {
  items: Project[]
  open: boolean
  inspectorOpen: boolean
  pulseTick: number
  toastLabel: string | null
  flyingItems: FlyingCover[]
  bagButtonRef: RefObject<HTMLButtonElement | null>
  coverPath: (project: Project) => string
  publicPath: (path: string) => string
  onToggleOpen: () => void
  onClose: () => void
  onRemove: (projectId: string) => void
  onOpenProject: (project: Project) => void
  onClear: () => void
}

export function FloatingBagWidget({
  items,
  open,
  inspectorOpen,
  pulseTick,
  toastLabel,
  flyingItems,
  bagButtonRef,
  coverPath,
  publicPath,
  onToggleOpen,
  onClose,
  onRemove,
  onOpenProject,
  onClear,
}: FloatingBagWidgetProps) {
  return (
    <>
      {/* Flying project cover thumbnails arcing into the bottom-right bag */}
      {flyingItems.map((fly) => (
        <div
          key={fly.key}
          className="flying-cover"
          style={
            {
              left: `${fly.fromX}px`,
              top: `${fly.fromY}px`,
              '--fly-dx': `${fly.dx}px`,
              '--fly-dy': `${fly.dy}px`,
              backgroundColor: fly.accent,
            } as CSSProperties
          }
          aria-hidden="true"
        >
          <img src={fly.cover} alt="" />
        </div>
      ))}

      {/* Bottom-right tactile Frosted Shopping Bag Dock */}
      <div className={`bag-dock ${inspectorOpen ? 'bag-dock--shifted' : ''}`}>
        {toastLabel && !open && (
          <div className="bag-toast" role="status" aria-live="polite">
            <span className="bag-toast__dot" />
            <span>{toastLabel}</span>
          </div>
        )}

        <button
          ref={bagButtonRef}
          type="button"
          key={`bag-btn-${pulseTick}`}
          className={`bag-fab ${pulseTick > 0 ? 'bag-fab--catch' : ''} ${open ? 'bag-fab--open' : ''}`}
          onClick={onToggleOpen}
          aria-label={`打开游戏栈购物袋，当前 ${items.length} 项`}
          aria-expanded={open}
        >
          {pulseTick > 0 && <span className="bag-fab__ripple" aria-hidden="true" />}

          {/* Miniature Ref 2 frosted carrier bag preview */}
          <span className="mini-bag" aria-hidden="true">
            <span className="mini-bag__contents">
              {items.slice(0, 3).map((item, idx) => (
                <span
                  key={item.id}
                  className={`mini-bag__swatch mini-bag__swatch--${idx}`}
                  style={{ backgroundImage: `url("${coverPath(item)}")`, backgroundColor: item.accent }}
                />
              ))}
            </span>
            <span className="mini-bag__shell" />
          </span>

          <span className="bag-fab__label">
            <span>bag</span>
            <strong className="bag-fab__count">{items.length}</strong>
          </span>
        </button>
      </div>

      {/* Expandable Frosted Stack Drawer anchored from bottom-right */}
      {open && (
        <div className="bag-sheet-layer" role="presentation">
          <button
            type="button"
            className="sheet-scrim"
            onClick={onClose}
            aria-label="关闭购物袋"
          />
          <aside className="bag-popover" role="dialog" aria-modal="true" aria-label="游戏栈购物袋">
            <FrostedStackPanel
              items={items}
              coverPath={coverPath}
              publicPath={publicPath}
              onRemove={onRemove}
              onOpenProject={(project) => {
                onClose()
                onOpenProject(project)
              }}
              onClear={onClear}
              onCloseSheet={onClose}
            />
          </aside>
        </div>
      )}
    </>
  )
}
