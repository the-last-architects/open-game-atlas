import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Check, Copy, PanelRightClose, Plus } from 'lucide-react'
import { creators, projects, skills } from '../data/projects'
import { getLaunchOptions } from '../lib/project-actions'
import type { Creator, Project, ProjectShowcase, Skill } from '../types'

export type InspectorTarget =
  | { kind: 'project'; item: Project }
  | { kind: 'creator'; item: Creator }
  | { kind: 'skill'; item: Skill }

type InspectorSheetProps = {
  target: InspectorTarget
  canGoBack: boolean
  coverPath: (project: Project) => string
  stackIds: string[]
  onBack: () => void
  onClose: () => void
  onNavigate: (next: InspectorTarget) => void
  onToggleStack: (project: Project, sourceEl?: HTMLElement | null) => void
  onAddManyToStack: (items: Project[], sourceEl?: HTMLElement | null) => void
}

const showcaseKindLabel: Record<ProjectShowcase['kind'], string> = {
  game: 'Game',
  demo: 'Demo',
  showcase: 'Showcase',
}

export function InspectorSheet({
  target,
  canGoBack,
  coverPath,
  stackIds,
  onBack,
  onClose,
  onNavigate,
  onToggleStack,
  onAddManyToStack,
}: InspectorSheetProps) {
  const [copiedSetup, setCopiedSetup] = useState(false)

  const copySetup = async (text: string) => {
    await navigator.clipboard?.writeText(text)
    setCopiedSetup(true)
    window.setTimeout(() => setCopiedSetup(false), 1600)
  }

  return (
    <>
      <button
        type="button"
        className="detail-mobile-scrim"
        onClick={onClose}
        aria-label="收起详情预览"
      />
      <aside
        className="detail-pane"
        role="complementary"
        aria-label="项目详情预览"
        aria-labelledby="inspector-title"
      >
        <div className="detail-pane__bar">
          <div className="detail-pane__crumb">
            {canGoBack && (
              <button type="button" className="text-back" onClick={onBack}>
                <ArrowLeft size={18} strokeWidth={1.7} />
                <span>返回</span>
              </button>
            )}
            <span className="micro-label">
              {target.kind === 'project'
                ? target.item.categoryLabel
                : target.kind === 'creator'
                  ? `Creator · ${target.item.type}`
                  : `Skill · ${target.item.mark}`}
            </span>
          </div>

          <div className="detail-pane__bar-actions">
            {target.kind === 'project' && (
              <button
                type="button"
                className={`pill-cta ${stackIds.includes(target.item.id) ? 'pill-cta--muted' : ''}`}
                onClick={(event) => onToggleStack(target.item, event.currentTarget)}
              >
                {stackIds.includes(target.item.id) ? (
                  <>
                    <Check size={16} strokeWidth={2.2} />
                    <span>已在购物袋</span>
                  </>
                ) : (
                  <>
                    <Plus size={16} strokeWidth={2} />
                    <span>加入购物袋</span>
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              className="quiet-icon-btn"
              onClick={onClose}
              aria-label="收起右侧预览栏"
              title="收起右侧预览栏 (Esc)"
            >
              <PanelRightClose size={20} strokeWidth={1.7} />
            </button>
          </div>
        </div>

        <div className="detail-pane__scroll">
          {target.kind === 'project' && (
            <ProjectSpecimen
              project={target.item}
              coverPath={coverPath}
              copiedSetup={copiedSetup}
              onCopySetup={copySetup}
              onNavigate={onNavigate}
            />
          )}

          {target.kind === 'creator' && (
            <CreatorSpecimen
              creator={target.item}
              coverPath={coverPath}
              onNavigate={onNavigate}
            />
          )}

          {target.kind === 'skill' && (
            <SkillSpecimen
              skill={target.item}
              coverPath={coverPath}
              stackIds={stackIds}
              onNavigate={onNavigate}
              onToggleStack={onToggleStack}
              onAddManyToStack={onAddManyToStack}
            />
          )}
        </div>
      </aside>
    </>
  )
}

function ProjectSpecimen({
  project,
  coverPath,
  copiedSetup,
  onCopySetup,
  onNavigate,
}: {
  project: Project
  coverPath: (project: Project) => string
  copiedSetup: boolean
  onCopySetup: (text: string) => void
  onNavigate: (next: InspectorTarget) => void
}) {
  const launchOptions = getLaunchOptions(project)
  const projectCreators = (project.creatorIds ?? [])
    .map((id) => creators.find((creator) => creator.id === id))
    .filter((creator): creator is Creator => Boolean(creator))
  const projectSkills = skills.filter((skill) => skill.projectIds.includes(project.id))

  return (
    <div className="specimen-body">
      <figure className="specimen-plate">
        <div className="specimen-plate__media">
          <img src={coverPath(project)} alt={project.name} />
        </div>
        <figcaption className="specimen-plate__caption">
          <span>{project.license}</span>
          <span>{project.stars} stars</span>
          <span>{project.updated}</span>
        </figcaption>
      </figure>

      <header className="specimen-header">
        <h2 id="inspector-title">{project.name}</h2>
        <p className="specimen-tagline">{project.tagline}</p>
        <p className="specimen-description">{project.description}</p>
      </header>

      <section className="specimen-section">
        <h3 className="micro-label">Highlights</h3>
        <ul className="editorial-list">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </section>

      <section className="specimen-section">
        <div className="specimen-section__head">
          <h3 className="micro-label">使用了这个项目构建的游戏 / 案例</h3>
          <span className="micro-count">{project.showcases?.length ?? 0}</span>
        </div>
        {project.showcases?.length ? (
          <div className="editorial-table">
            {project.showcases.map((showcase) => (
              <a
                className="editorial-row"
                key={`${showcase.kind}-${showcase.name}`}
                href={showcase.url}
                target="_blank"
                rel="noreferrer"
              >
                <span className="editorial-row__kind">{showcaseKindLabel[showcase.kind]}</span>
                <span className="editorial-row__main">
                  <strong>{showcase.name}</strong>
                  {showcase.note && <small>{showcase.note}</small>}
                  {showcase.stack?.length ? (
                    <span className="editorial-row__stack">{showcase.stack.join(' · ')}</span>
                  ) : null}
                </span>
                <ArrowUpRight size={18} strokeWidth={1.6} />
              </a>
            ))}
          </div>
        ) : (
          <p className="specimen-empty">公开游戏与案例正在收录。</p>
        )}
      </section>

      {projectCreators.length > 0 && (
        <section className="specimen-section">
          <h3 className="micro-label">创作者</h3>
          <div className="editorial-table">
            {projectCreators.map((creator) => (
              <button
                type="button"
                className="editorial-row"
                key={creator.id}
                onClick={() => onNavigate({ kind: 'creator', item: creator })}
              >
                <span className="editorial-row__mark">{creator.mark}</span>
                <span className="editorial-row__main">
                  <strong>{creator.name}</strong>
                  <small>{creator.links.map((link) => link.label).join(' · ')}</small>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.6} />
              </button>
            ))}
          </div>
        </section>
      )}

      {projectSkills.length > 0 && (
        <section className="specimen-section">
          <h3 className="micro-label">所属 Skill 路径</h3>
          <div className="editorial-table">
            {projectSkills.map((skill) => (
              <button
                type="button"
                className="editorial-row"
                key={skill.id}
                onClick={() => onNavigate({ kind: 'skill', item: skill })}
              >
                <span className="editorial-row__kind">{skill.mark}</span>
                <span className="editorial-row__main">
                  <strong>{skill.name}</strong>
                  <small>{skill.description}</small>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.6} />
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="specimen-section specimen-meta-grid">
        <div>
          <h3 className="micro-label">适用场景</h3>
          <p className="slash-list">{project.useCases.join(' / ')}</p>
        </div>
        <div>
          <h3 className="micro-label">技术与平台</h3>
          <p className="slash-list">
            {[...project.technologies, ...project.platforms.slice(0, 3)].join(' / ')}
          </p>
        </div>
      </section>

      <section className="specimen-section">
        <h3 className="micro-label">开始与一键部署</h3>
        <div className="editorial-table">
          {launchOptions.map((option) => (
            <a
              className="editorial-row"
              key={option.id}
              href={option.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="editorial-row__kind">{option.id}</span>
              <span className="editorial-row__main">
                <strong>{option.label}</strong>
                <small>{option.description}</small>
              </span>
              <ArrowUpRight size={18} strokeWidth={1.6} />
            </a>
          ))}
          <a className="editorial-row" href={project.docs} target="_blank" rel="noreferrer">
            <span className="editorial-row__kind">docs</span>
            <span className="editorial-row__main">
              <strong>官方文档</strong>
              <small>API 参考与入门指南</small>
            </span>
            <ArrowUpRight size={18} strokeWidth={1.6} />
          </a>
        </div>

        <button
          type="button"
          className="setup-command"
          onClick={() => onCopySetup(project.setup)}
          title="点击复制安装命令"
        >
          <code>{project.setup}</code>
          <span className="setup-command__action">
            {copiedSetup ? <Check size={16} /> : <Copy size={16} />}
            <span>{copiedSetup ? '已复制' : '复制'}</span>
          </span>
        </button>
      </section>
    </div>
  )
}

function CreatorSpecimen({
  creator,
  coverPath,
  onNavigate,
}: {
  creator: Creator
  coverPath: (project: Project) => string
  onNavigate: (next: InspectorTarget) => void
}) {
  const creatorProjects = creator.projectIds
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project))

  const creatorGames = creatorProjects.flatMap((project) =>
    (project.showcases ?? [])
      .filter((showcase) => showcase.kind === 'game')
      .map((showcase) => ({ ...showcase, projectName: project.name })),
  )

  return (
    <div className="specimen-body">
      <header className="specimen-header specimen-header--profile">
        <span className="profile-monogram">{creator.mark}</span>
        <h2 id="inspector-title">{creator.name}</h2>
        <p className="specimen-description">{creator.bio}</p>
        <div className="profile-external-links">
          {creator.links.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={idx === 0 ? 'accent-link-block' : 'quiet-external-link'}
            >
              <span>{link.label}</span>
              <ArrowUpRight size={16} strokeWidth={1.7} />
            </a>
          ))}
        </div>
      </header>

      <section className="specimen-section">
        <div className="specimen-section__head">
          <h3 className="micro-label">关联开源项目</h3>
          <span className="micro-count">{creatorProjects.length}</span>
        </div>
        <div className="editorial-table">
          {creatorProjects.map((project) => (
            <button
              type="button"
              className="editorial-row editorial-row--media"
              key={project.id}
              onClick={() => onNavigate({ kind: 'project', item: project })}
            >
              <span
                className="editorial-row__thumb"
                style={{ backgroundImage: `url("${coverPath(project)}")` }}
              />
              <span className="editorial-row__main">
                <strong>{project.name}</strong>
                <small>
                  {project.categoryLabel} · {project.tagline}
                </small>
              </span>
              <ArrowUpRight size={18} strokeWidth={1.6} />
            </button>
          ))}
        </div>
      </section>

      {creatorGames.length > 0 && (
        <section className="specimen-section">
          <h3 className="micro-label">使用其项目构建的公开游戏</h3>
          <div className="editorial-table">
            {creatorGames.map((game) => (
              <a
                className="editorial-row"
                key={`${game.projectName}-${game.name}`}
                href={game.url}
                target="_blank"
                rel="noreferrer"
              >
                <span className="editorial-row__kind">Game</span>
                <span className="editorial-row__main">
                  <strong>{game.name}</strong>
                  <small>{game.projectName}</small>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.6} />
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="specimen-section">
        <h3 className="micro-label">代表作品与入口</h3>
        <div className="editorial-table">
          {creator.works.map((work) => (
            <a
              className="editorial-row"
              key={`${work.kind}-${work.name}`}
              href={work.url}
              target="_blank"
              rel="noreferrer"
            >
              <span className="editorial-row__kind">{work.kind}</span>
              <span className="editorial-row__main">
                <strong>{work.name}</strong>
                {work.note && <small>{work.note}</small>}
              </span>
              <ArrowUpRight size={18} strokeWidth={1.6} />
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}

function SkillSpecimen({
  skill,
  coverPath,
  stackIds,
  onNavigate,
  onToggleStack,
  onAddManyToStack,
}: {
  skill: Skill
  coverPath: (project: Project) => string
  stackIds: string[]
  onNavigate: (next: InspectorTarget) => void
  onToggleStack: (project: Project, sourceEl?: HTMLElement | null) => void
  onAddManyToStack: (items: Project[], sourceEl?: HTMLElement | null) => void
}) {
  const skillProjects = skill.projectIds
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project))

  const skillCreators = (skill.creatorIds ?? [])
    .map((id) => creators.find((creator) => creator.id === id))
    .filter((creator): creator is Creator => Boolean(creator))

  return (
    <div className="specimen-body">
      <header className="specimen-header specimen-header--profile">
        <span className="accent-link-block">{skill.mark}</span>
        <h2 id="inspector-title">{skill.name}</h2>
        <p className="specimen-description">{skill.description}</p>
        <div className="skill-header-action">
          <button
            type="button"
            className="pill-cta"
            onClick={(event) => onAddManyToStack(skillProjects, event.currentTarget)}
          >
            <Plus size={16} strokeWidth={2} />
            <span>整套加入购物袋 ({skillProjects.length})</span>
          </button>
        </div>
      </header>

      <section className="specimen-section">
        <h3 className="micro-label">路径工具</h3>
        <p className="slash-list">{skill.tools.join(' / ')}</p>
      </section>

      <section className="specimen-section">
        <div className="specimen-section__head">
          <h3 className="micro-label">关联开源项目</h3>
          <span className="micro-count">{skillProjects.length}</span>
        </div>
        <div className="editorial-table">
          {skillProjects.map((project) => {
            const inStack = stackIds.includes(project.id)
            return (
              <div className="editorial-row editorial-row--split" key={project.id}>
                <button
                  type="button"
                  className="editorial-row__link-area"
                  onClick={() => onNavigate({ kind: 'project', item: project })}
                >
                  <span
                    className="editorial-row__thumb"
                    style={{ backgroundImage: `url("${coverPath(project)}")` }}
                  />
                  <span className="editorial-row__main">
                    <strong>{project.name}</strong>
                    <small>{project.tagline}</small>
                  </span>
                </button>
                <button
                  type="button"
                  className={`mini-plus ${inStack ? 'mini-plus--active' : ''}`}
                  onClick={(event) => onToggleStack(project, event.currentTarget)}
                  aria-label={inStack ? `移除 ${project.name}` : `收入 ${project.name}`}
                >
                  {inStack ? <Check size={16} /> : <Plus size={16} />}
                </button>
              </div>
            )
          })}
        </div>
      </section>

      {skillCreators.length > 0 && (
        <section className="specimen-section">
          <h3 className="micro-label">相关创作者</h3>
          <div className="editorial-table">
            {skillCreators.map((creator) => (
              <button
                type="button"
                className="editorial-row"
                key={creator.id}
                onClick={() => onNavigate({ kind: 'creator', item: creator })}
              >
                <span className="editorial-row__mark">{creator.mark}</span>
                <span className="editorial-row__main">
                  <strong>{creator.name}</strong>
                  <small>{creator.bio}</small>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.6} />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
