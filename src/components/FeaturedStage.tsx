import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus } from 'lucide-react'
import { messages } from '../i18n'
import type { Locale } from '../i18n'
import type { Project } from '../types'

type FeaturedStageProps = {
  locale: Locale
  projects: Project[]
  coverPath: (project: Project) => string
  stackIds: string[]
  onOpenProject: (project: Project) => void
  onToggleStack: (project: Project, sourceEl?: HTMLElement | null) => void
}

const shortHost = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export function FeaturedStage({
  locale,
  projects,
  coverPath,
  stackIds,
  onOpenProject,
  onToggleStack,
}: FeaturedStageProps) {
  const railRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const t = messages[locale]

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    const onScroll = () => {
      const width = rail.clientWidth
      if (!width) return
      const next = Math.round(rail.scrollLeft / width)
      setActiveIndex(Math.max(0, Math.min(projects.length - 1, next)))
    }
    rail.addEventListener('scroll', onScroll, { passive: true })
    return () => rail.removeEventListener('scroll', onScroll)
  }, [projects.length])

  const scrollToSlide = (index: number) => {
    const rail = railRef.current
    if (!rail || !projects.length) return
    const wrapped = (index + projects.length) % projects.length
    rail.scrollTo({ left: wrapped * rail.clientWidth, behavior: 'smooth' })
    setActiveIndex(wrapped)
  }

  if (!projects.length) return null

  return (
    <section className="poster-section" aria-label={t.posterAria}>
      <div className="poster-sky">
        <p className="poster-sky__line">
          {t.posterLeadMain} — <em>{t.posterLeadSub}</em>
        </p>
        <div className="poster-sky__nav" aria-label={t.posterNavAria}>
          <button
            type="button"
            className="quiet-icon-btn"
            onClick={() => scrollToSlide(activeIndex - 1)}
            aria-label={t.prevFeatured}
          >
            <ArrowLeft size={18} strokeWidth={1.7} />
          </button>
          <span className="poster-sky__counter">
            {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="quiet-icon-btn"
            onClick={() => scrollToSlide(activeIndex + 1)}
            aria-label={t.nextFeatured}
          >
            <ArrowRight size={18} strokeWidth={1.7} />
          </button>
        </div>
      </div>

      <div className="poster-rail" ref={railRef} tabIndex={0} aria-label={t.posterRailAria}>
        {projects.map((project, idx) => {
          const inStack = stackIds.includes(project.id)
          const folio = String(idx + 1).padStart(2, '0')
          const cover = coverPath(project)
          return (
            <article className="poster-slide" key={project.id}>
              <div
                className="poster-slide__bg"
                style={{ backgroundImage: `url("${cover}")` }}
                aria-hidden="true"
              />
              <div className="poster-slide__scrim" aria-hidden="true" />

              <div className="poster-slide__inner">
                <button
                  type="button"
                  className="specimen-frame"
                  onClick={() => onOpenProject(project)}
                  aria-label={t.viewDetailsOf(project.name)}
                >
                  <span className="specimen-frame__window">
                    <img src={cover} alt={project.name} loading={idx === 0 ? 'eager' : 'lazy'} />
                  </span>
                  <span className="specimen-frame__caption">
                    <em className="specimen-frame__kicker">{project.categoryLabel}</em>
                    <strong className="specimen-frame__title-block">{project.name}.</strong>
                  </span>
                </button>

                <div className="poster-editorial">
                  <p className="poster-editorial__lead">{project.tagline}</p>
                  <p className="poster-editorial__body">{project.description}</p>
                  <div className="poster-editorial__meta">
                    <a
                      className="poster-domain-chip"
                      href={project.homepage}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {shortHost(project.homepage)}
                    </a>
                    <span className="poster-meta-text">
                      {project.license} · {project.stars}
                    </span>
                  </div>
                  <div className="poster-editorial__actions">
                    <button
                      type="button"
                      className="poster-text-action"
                      onClick={() => onOpenProject(project)}
                    >
                      <span>{t.previewInRight}</span>
                      <ArrowUpRight size={17} strokeWidth={1.8} />
                    </button>
                    <button
                      type="button"
                      className={`poster-text-action ${inStack ? 'poster-text-action--active' : ''}`}
                      onClick={(event) => onToggleStack(project, event.currentTarget)}
                    >
                      {inStack ? <Check size={17} strokeWidth={2} /> : <Plus size={17} strokeWidth={1.8} />}
                      <span>{inStack ? t.inBag : t.addToBag}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="poster-slide__bottom">
                <span className="poster-slide__footnote">
                  {project.highlights[0] ?? project.setup}
                </span>
                <button
                  type="button"
                  className="poster-folio"
                  onClick={() => scrollToSlide(idx + 1)}
                  aria-label={t.nextExhibit}
                  title={t.nextExhibitTitle}
                >
                  <span>{folio[0]}</span>
                  <span>{folio[1]}</span>
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
