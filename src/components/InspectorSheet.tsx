import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Check, Copy, PanelRightClose, Plus } from 'lucide-react'
import { messages } from '../i18n'
import type { Locale } from '../i18n'
import { getLaunchOptions } from '../lib/project-actions'
import type { Creator, Project, ProjectShowcase, Skill } from '../types'

export type InspectorTargetRef =
  | { kind: 'project'; id: string }
  | { kind: 'creator'; id: string }
  | { kind: 'skill'; id: string }

type InspectorSheetProps = {
  locale: Locale
  target: InspectorTargetRef
  allProjects: Project[]
  allCreators: Creator[]
  allSkills: Skill[]
  canGoBack: boolean
  coverPath: (project: Project) => string
  stackIds: string[]
  onBack: () => void
  onClose: () => void
  onNavigate: (next: InspectorTargetRef) => void
  onToggleStack: (project: Project, sourceEl?: HTMLElement | null) => void
  onAddManyToStack: (items: Project[], sourceEl?: HTMLElement | null) => void
}

const showcaseKindLabel: Record<ProjectShowcase['kind'], string> = {
  game: 'Game',
  demo: 'Demo',
  showcase: 'Showcase',
}

export function InspectorSheet({
  locale,
  target,
  allProjects,
  allCreators,
  allSkills,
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
  const t = messages[locale]

  const projectItem =
    target.kind === 'project' ? allProjects.find((p) => p.id === target.id) ?? null : null
  const creatorItem =
    target.kind === 'creator' ? allCreators.find((c) => c.id === target.id) ?? null : null
  const skillItem =
    target.kind === 'skill' ? allSkills.find((s) => s.id === target.id) ?? null : null

  if (!projectItem && !creatorItem && !skillItem) return null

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
        aria-label={t.closeDetail}
      />
      <aside
        className="detail-pane"
        role="complementary"
        aria-label={t.detailAria}
        aria-labelledby="inspector-title"
      >
        <div className="detail-pane__bar">
          <div className="detail-pane__crumb">
            {canGoBack && (
              <button type="button" className="text-back" onClick={onBack}>
                <ArrowLeft size={18} strokeWidth={1.7} />
                <span>{t.back}</span>
              </button>
            )}
            <span className="micro-label">
              {projectItem
                ? projectItem.categoryLabel
                : creatorItem
                  ? `Creator · ${creatorItem.type}`
                  : `Skill · ${skillItem!.mark}`}
            </span>
          </div>

          <div className="detail-pane__bar-actions">
            {projectItem && (
              <button
                type="button"
                className={`pill-cta ${stackIds.includes(projectItem.id) ? 'pill-cta--muted' : ''}`}
                onClick={(event) => onToggleStack(projectItem, event.currentTarget)}
              >
                {stackIds.includes(projectItem.id) ? (
                  <>
                    <Check size={16} strokeWidth={2.2} />
                    <span>{t.inBag}</span>
                  </>
                ) : (
                  <>
                    <Plus size={16} strokeWidth={2} />
                    <span>{t.addToBag}</span>
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              className="quiet-icon-btn"
              onClick={onClose}
              aria-label={t.collapseDetail}
              title={t.collapseDetail}
            >
              <PanelRightClose size={20} strokeWidth={1.7} />
            </button>
          </div>
        </div>

        <div className="detail-pane__scroll">
          {projectItem && (
            <ProjectSpecimen
              locale={locale}
              project={projectItem}
              allCreators={allCreators}
              allSkills={allSkills}
              coverPath={coverPath}
              copiedSetup={copiedSetup}
              onCopySetup={copySetup}
              onNavigate={onNavigate}
            />
          )}

          {creatorItem && (
            <CreatorSpecimen
              locale={locale}
              creator={creatorItem}
              allProjects={allProjects}
              coverPath={coverPath}
              onNavigate={onNavigate}
            />
          )}

          {skillItem && (
            <SkillSpecimen
              locale={locale}
              skill={skillItem}
              allProjects={allProjects}
              allCreators={allCreators}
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
  locale,
  project,
  allCreators,
  allSkills,
  coverPath,
  copiedSetup,
  onCopySetup,
  onNavigate,
}: {
  locale: Locale
  project: Project
  allCreators: Creator[]
  allSkills: Skill[]
  coverPath: (project: Project) => string
  copiedSetup: boolean
  onCopySetup: (text: string) => void
  onNavigate: (next: InspectorTargetRef) => void
}) {
  const t = messages[locale]
  const launchOptions = getLaunchOptions(project, locale)
  const projectCreators = (project.creatorIds ?? [])
    .map((id) => allCreators.find((creator) => creator.id === id))
    .filter((creator): creator is Creator => Boolean(creator))
  const projectSkills = allSkills.filter((skill) => skill.projectIds.includes(project.id))

  return (
    <div className="specimen-body">
      <figure className="specimen-plate">
        <div className="specimen-plate__media">
          <img src={coverPath(project)} alt={project.name} />
        </div>
        <figcaption className="specimen-plate__caption">
          <span>{project.license}</span>
          <span>{project.stars === 'curated' ? (locale === 'en' ? 'curated' : '精选收录') : `${project.stars} stars`}</span>
          <span>{project.updated}</span>
        </figcaption>
      </figure>

      <header className="specimen-header">
        <h2 id="inspector-title">{project.name}</h2>
        <p className="specimen-tagline">{project.tagline}</p>
        <p className="specimen-description">{project.description}</p>
      </header>

      <section className="specimen-section">
        <h3 className="micro-label">{t.highlightsHeading}</h3>
        <ul className="editorial-list">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </section>

      <section className="specimen-section">
        <div className="specimen-section__head">
          <h3 className="micro-label">{t.showcasesHeading}</h3>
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
          <p className="specimen-empty">{t.showcasesEmpty}</p>
        )}
      </section>

      {projectCreators.length > 0 && (
        <section className="specimen-section">
          <h3 className="micro-label">{t.creatorsHeading}</h3>
          <div className="editorial-table">
            {projectCreators.map((creator) => (
              <button
                type="button"
                className="editorial-row"
                key={creator.id}
                onClick={() => onNavigate({ kind: 'creator', id: creator.id })}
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
          <h3 className="micro-label">{t.skillsHeading}</h3>
          <div className="editorial-table">
            {projectSkills.map((skill) => (
              <button
                type="button"
                className="editorial-row"
                key={skill.id}
                onClick={() => onNavigate({ kind: 'skill', id: skill.id })}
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
          <h3 className="micro-label">{t.useCasesHeading}</h3>
          <p className="slash-list">{project.useCases.join(' / ')}</p>
        </div>
        <div>
          <h3 className="micro-label">{t.techPlatformsHeading}</h3>
          <p className="slash-list">
            {[...project.technologies, ...project.platforms.slice(0, 3)].join(' / ')}
          </p>
        </div>
      </section>

      <section className="specimen-section">
        <h3 className="micro-label">{t.startDeployHeading}</h3>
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
              <strong>{t.officialDocsTitle}</strong>
              <small>{t.officialDocsSub}</small>
            </span>
            <ArrowUpRight size={18} strokeWidth={1.6} />
          </a>
        </div>

        <button
          type="button"
          className="setup-command"
          onClick={() => onCopySetup(project.setup)}
          title={t.copySetupTitle}
        >
          <code>{project.setup}</code>
          <span className="setup-command__action">
            {copiedSetup ? <Check size={16} /> : <Copy size={16} />}
            <span>{copiedSetup ? t.copied : t.copy}</span>
          </span>
        </button>
      </section>
    </div>
  )
}

function CreatorSpecimen({
  locale,
  creator,
  allProjects,
  coverPath,
  onNavigate,
}: {
  locale: Locale
  creator: Creator
  allProjects: Project[]
  coverPath: (project: Project) => string
  onNavigate: (next: InspectorTargetRef) => void
}) {
  const t = messages[locale]
  const creatorProjects = creator.projectIds
    .map((id) => allProjects.find((project) => project.id === id))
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
          <h3 className="micro-label">{t.relatedProjectsHeading}</h3>
          <span className="micro-count">{creatorProjects.length}</span>
        </div>
        <div className="editorial-table">
          {creatorProjects.map((project) => (
            <button
              type="button"
              className="editorial-row editorial-row--media"
              key={project.id}
              onClick={() => onNavigate({ kind: 'project', id: project.id })}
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
          <h3 className="micro-label">{t.publicGamesHeading}</h3>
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
        <h3 className="micro-label">{t.publicWorksHeading}</h3>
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
  locale,
  skill,
  allProjects,
  allCreators,
  coverPath,
  stackIds,
  onNavigate,
  onToggleStack,
  onAddManyToStack,
}: {
  locale: Locale
  skill: Skill
  allProjects: Project[]
  allCreators: Creator[]
  coverPath: (project: Project) => string
  stackIds: string[]
  onNavigate: (next: InspectorTargetRef) => void
  onToggleStack: (project: Project, sourceEl?: HTMLElement | null) => void
  onAddManyToStack: (items: Project[], sourceEl?: HTMLElement | null) => void
}) {
  const t = messages[locale]
  const skillProjects = skill.projectIds
    .map((id) => allProjects.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project))

  const skillCreators = (skill.creatorIds ?? [])
    .map((id) => allCreators.find((creator) => creator.id === id))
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
            <span>{t.addAllToBag(skillProjects.length)}</span>
          </button>
        </div>
      </header>

      <section className="specimen-section">
        <h3 className="micro-label">{t.pathToolsHeading}</h3>
        <p className="slash-list">{skill.tools.join(' / ')}</p>
      </section>

      <section className="specimen-section">
        <div className="specimen-section__head">
          <h3 className="micro-label">{t.relatedProjectsHeading}</h3>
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
                  onClick={() => onNavigate({ kind: 'project', id: project.id })}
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
                  aria-label={inStack ? t.removeFromBagOf(project.name) : t.addToBagOf(project.name)}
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
          <h3 className="micro-label">{t.relatedCreatorsHeading}</h3>
          <div className="editorial-table">
            {skillCreators.map((creator) => (
              <button
                type="button"
                className="editorial-row"
                key={creator.id}
                onClick={() => onNavigate({ kind: 'creator', id: creator.id })}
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
