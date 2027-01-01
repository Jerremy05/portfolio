import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { ArrowLeft, ArrowUpRight, MagnifyingGlassPlus, PlayCircle, X } from '@phosphor-icons/react'
import { HeadMeta } from '@/app/PageMeta'
import { RouteStage } from '@/app/RouteStage'
import { findGhlProject, ghlProjectPath, type GhlProject } from '@/content/ghl-projects'
import { projectTechnical } from '@/content/project-technical'
import { site } from '@/content/site'
import { setScrollLock } from '@/lib/motion/smooth-scroll'
import './ghl-case-study.css'

/** Allow only known HTTPS video providers; load the frame only after a visitor clicks play. */
function videoEmbed(url: string): { src: string; provider: 'YouTube' | 'Loom' } | null {
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'https:') return null
    if (['loom.com', 'www.loom.com'].includes(parsed.hostname)) {
      const match = /^\/(?:share|embed)\/([a-zA-Z0-9]+)\/?$/.exec(parsed.pathname)
      return match ? { src: `https://www.loom.com/embed/${match[1]}`, provider: 'Loom' } : null
    }
    let id: string | null = null
    if (parsed.hostname === 'youtu.be') {
      id = /^\/([\w-]{11})\/?$/.exec(parsed.pathname)?.[1] ?? null
    } else if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(parsed.hostname)) {
      id = parsed.pathname === '/watch' ? parsed.searchParams.get('v') : /^\/embed\/([\w-]{11})\/?$/.exec(parsed.pathname)?.[1] ?? null
    }
    return id && /^[\w-]{11}$/.test(id)
      ? { src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`, provider: 'YouTube' }
      : null
  } catch {
    return null
  }
}

function VideoPlayButton({ poster, title, detail, onPlay }: { poster?: GhlProject['cover']; title: string; detail: string; onPlay: () => void }) {
  return (
    <button type="button" onClick={onPlay} className={`ghl-study__play${poster ? ' ghl-study__play--poster' : ''}`}>
      {poster ? <img className="ghl-study__poster" src={poster.src} alt="" width={poster.width} height={poster.height} loading="lazy" decoding="async" /> : null}
      <span className="ghl-study__play-copy">
        <PlayCircle size={48} weight="light" aria-hidden />
        <strong>{title}</strong>
        <span>{detail}</span>
      </span>
    </button>
  )
}

function DemoVideo({ project }: { project: GhlProject }) {
  const [playing, setPlaying] = useState(false)
  const embed = project.video ? videoEmbed(project.video.url) : null
  const duration = project.video?.duration ?? project.duration
  return (
    <section className="ghl-study__video-section" aria-label="Video demonstration">
      <div className="ghl-study__video">
        {embed && playing ? (
          <iframe src={embed.src} title={`${project.name} video walkthrough`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        ) : embed ? (
          <VideoPlayButton poster={project.video?.poster} title="Watch the walkthrough" detail={`${embed.provider}${duration ? ` · ${duration}` : ''}`} onPlay={() => setPlaying(true)} />
        ) : (
          <div className="ghl-study__video-pending">
            <PlayCircle size={40} weight="light" aria-hidden />
            <strong>Video demonstration</strong>
            <span>{project.duration ? `${project.duration} walkthrough · ` : ''}Video link coming soon</span>
          </div>
        )}
      </div>
      {embed && project.video ? <a className="ghl-study__external" href={project.video.url} target="_blank" rel="noopener noreferrer">Watch on {embed.provider} <ArrowUpRight size={15} aria-hidden /></a> : null}
    </section>
  )
}

function FunnelPreview({ project }: { project: GhlProject }) {
  const [playing, setPlaying] = useState(false)
  const preview = project.funnelPreview
  if (!preview) return null
  const embed = preview.url ? videoEmbed(preview.url) : null
  return (
    <section className="ghl-study__section ghl-study__funnel" aria-labelledby="funnel-preview-title">
      <h2 id="funnel-preview-title">Funnel preview</h2>
      <p>{preview.description}</p>
      <div className="ghl-study__video ghl-study__funnel-video">
        {embed && playing ? (
          <iframe src={embed.src} title={`${project.name} funnel walkthrough`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        ) : embed ? (
          <VideoPlayButton poster={preview.poster} title="Watch the funnel preview" detail={embed.provider} onPlay={() => setPlaying(true)} />
        ) : preview.video ? (
          <video controls playsInline preload="none" src={preview.video.src} poster={preview.video.poster} aria-label={`${project.name} funnel preview`}>
            {preview.video.captions ? <track kind="captions" src={preview.video.captions} srcLang="en" label="English" /> : null}
            Your browser does not support video playback.
          </video>
        ) : (
          <div className="ghl-study__video-pending">
            <PlayCircle size={40} weight="light" aria-hidden />
            <strong>Funnel walkthrough</strong>
            <span>Video coming soon</span>
          </div>
        )}
      </div>
      {embed && preview.url ? <a className="ghl-study__external" href={preview.url} target="_blank" rel="noopener noreferrer">Watch funnel preview on {embed.provider} <ArrowUpRight size={15} aria-hidden /></a> : preview.video ? <a className="ghl-study__external" href={preview.video.src} target="_blank" rel="noopener noreferrer">Open funnel video <ArrowUpRight size={15} aria-hidden /></a> : null}
    </section>
  )
}

type Screenshot = GhlProject['screenshots'][number]
type ScreenshotZoom = 'fit' | 100 | 150 | 200

/** Keep screenshot grids unmounted until their native disclosure is opened. */
function ScreenshotGroup({ title, shots, onOpen }: { title: string; shots: Screenshot[]; onOpen: (shot: Screenshot) => void }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <details className="ghl-study__screen-group" onToggle={event => setExpanded(event.currentTarget.open)}>
      <summary className="ghl-study__screen-summary">
        <span className="ghl-study__screen-group-name">{title}</span>
        <span className="ghl-study__screen-count">{shots.length} {shots.length === 1 ? 'image' : 'images'}</span>
        <span className="ghl-study__screen-toggle" aria-hidden="true">
          <span className="ghl-study__screen-show">Show</span>
          <span className="ghl-study__screen-hide">Hide</span>
          <span className="ghl-study__screen-chevron" />
        </span>
      </summary>
      {expanded ? (
        <div className="ghl-study__screens">
          {shots.map(shot => (
            <figure key={shot.label}>
              {shot.image ? (
                <button type="button" className="ghl-study__screen-button" onClick={() => onOpen(shot)} aria-label={`Enlarge ${shot.label}`} aria-haspopup="dialog">
                  <img src={shot.image.src} alt={shot.image.alt} width={shot.image.width} height={shot.image.height} loading="lazy" decoding="async" />
                  <span className="ghl-study__screen-zoom" aria-hidden="true"><MagnifyingGlassPlus size={20} weight="bold" /></span>
                </button>
              ) : <div className="ghl-study__pending">Screenshot coming soon</div>}
              <figcaption><h3>{shot.label}</h3><p>{shot.description}</p></figcaption>
            </figure>
            ))}
        </div>
      ) : null}
    </details>
  )
}

function ScreenshotGallery({ project }: { project: GhlProject }) {
  const [selected, setSelected] = useState<Screenshot | null>(null)
  const [zoom, setZoom] = useState<ScreenshotZoom>('fit')
  const dialog = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const locked = useRef(false)

  useEffect(() => {
    if (selected) stage.current?.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [selected])

  useEffect(() => () => {
    if (locked.current) {
      setScrollLock(false)
      locked.current = false
    }
  }, [])

  function open(shot: Screenshot) {
    if (!shot.image || !dialog.current || dialog.current.open) return
    setSelected(shot)
    setZoom('fit')
    dialog.current.showModal()
    setScrollLock(true)
    locked.current = true
  }

  function onClose() {
    if (locked.current) {
      setScrollLock(false)
      locked.current = false
    }
    setSelected(null)
  }

  const image = selected?.image
  return (
    <section className="ghl-study__section">
      <h2>System screenshots</h2>
      <div className="ghl-study__screen-groups">
        {Array.from(new Set(project.screenshots.map(shot => shot.group))).map(group => (
          <ScreenshotGroup key={group} title={group} shots={project.screenshots.filter(shot => shot.group === group)} onOpen={open} />
        ))}
      </div>
      <dialog ref={dialog} className="ghl-screen-viewer" aria-labelledby="ghl-screen-viewer-title" data-lenis-prevent onClose={onClose} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <header className="ghl-screen-viewer__toolbar">
          <h2 id="ghl-screen-viewer-title">{selected?.label ?? 'Screenshot preview'}</h2>
          <div className="ghl-screen-viewer__controls" role="group" aria-label="Screenshot zoom">
            {(['fit', 100, 150, 200] as const).map(value => (
              <button type="button" key={value} onClick={() => setZoom(value)} aria-pressed={zoom === value}>
                {value === 'fit' ? 'Fit width' : `${value}%`}
              </button>
            ))}
          </div>
          <button type="button" className="ghl-screen-viewer__close" aria-label="Close screenshot" onClick={() => dialog.current?.close()}>
            <X size={20} weight="bold" aria-hidden />
          </button>
        </header>
        <div ref={stage} className="ghl-screen-viewer__stage" data-fit={zoom === 'fit'} data-lenis-prevent tabIndex={0} role="region" aria-label="Scrollable screenshot">
          {image ? (
            <div className="ghl-screen-viewer__canvas">
              <img src={image.src} alt={image.alt} width={image.width} height={image.height} style={{ width: zoom === 'fit' ? '100%' : image.width * zoom / 100 }} draggable={false} />
            </div>
          ) : null}
        </div>
      </dialog>
    </section>
  )
}

export function GhlCaseStudyPage() {
  const { project: id } = useParams()
  const location = useLocation()
  const project = findGhlProject(id)
  const source = location.state?.from
  const fromServices = source === 'services'
  const fromFeatured = source === 'featured'
  const backLabel = fromServices ? 'Back to services' : fromFeatured ? 'Back to featured projects' : 'Back to projects'
  const back = fromServices ? '/#services' : fromFeatured ? '/#work' : typeof source === 'string' && /^\/work\/case-studies(?:\?|$)/.test(source) ? source : '/work/case-studies?category=ghl'
  if (!project) return <RouteStage title="Case study not found" label="Page not found" />

  return (
    <article className="ghl-study">
      <HeadMeta title={`${project.name} | ${site.name}`} description={project.summary} path={ghlProjectPath(project.id)} />
      <nav aria-label="Project navigation">
        <Link className="ghl-study__back" to={back}><ArrowLeft size={18} aria-hidden /> {backLabel}</Link>
      </nav>
      <header className="ghl-study__hero">
        <p className="ghl-study__eyebrow">GoHighLevel / Demo project</p>
        <h1>{project.name}</h1>
        <p className="ghl-study__subtitle">{project.subtitle}</p>
        <p className="ghl-study__summary">{project.summary}</p>
        <dl className="ghl-study__facts">
          <div><dt>Business type</dt><dd>{project.industry}</dd></div>
          <div><dt>Connected workflows</dt><dd>{project.workflowCount}</dd></div>
          <div><dt>Platform</dt><dd>GoHighLevel</dd></div>
        </dl>
      </header>
      <DemoVideo key={project.id} project={project} />
      <div className="ghl-study__body">
        <section className="ghl-study__split" aria-label="Project overview">
          <div><h2>The problem</h2><p>{project.problem}</p></div>
          <div><h2>The solution</h2><p>{project.solution}</p></div>
        </section>
        <FunnelPreview key={project.id} project={project} />
        <section className="ghl-study__section">
          <h2>How it works</h2>
          <ol className="ghl-study__flow" aria-label="Simplified system flow">
            {project.flow.map((step) => <li key={step}>{step}</li>)}
          </ol>
          <div className="ghl-study__workflows">
            {project.workflows.map((workflow, index) => (
              <div key={workflow.name}>
                <h3><span className="ghl-study__workflow-number">Workflow {index + 1}</span>{workflow.name}</h3>
                <p>{workflow.description}</p>
              </div>
            ))}
          </div>
          <div className="ghl-study__rationale">
            <h3>Why separate the workflows?</h3>
            <p>{project.workflowRationale}</p>
          </div>
        </section>
        {projectTechnical[project.id]?.length ? (
          <details className="ghl-study__screen-group ghl-study__technical">
            <summary className="ghl-study__screen-summary">
              <span className="ghl-study__screen-group-name">Technical explanation</span>
              <span className="ghl-study__screen-count">{projectTechnical[project.id]!.length} implementation topics</span>
              <span className="ghl-study__screen-toggle" aria-hidden="true">
                <span className="ghl-study__screen-show">Show</span>
                <span className="ghl-study__screen-hide">Hide</span>
                <span className="ghl-study__screen-chevron" />
              </span>
            </summary>
            <div className="ghl-study__technical-body">
              {projectTechnical[project.id]!.map(step => (
                <div key={step.title}><h3>{step.title}</h3><p>{step.body}</p></div>
              ))}
            </div>
          </details>
        ) : null}
        <ScreenshotGallery key={project.id} project={project} />
        <section className="ghl-study__split" aria-label="Benefits and limitations">
          <div><h2>Business benefits</h2><ul>{project.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul></div>
          <div><h2>Demo limitations</h2><ul>{project.limitations.map((limit) => <li key={limit}>{limit}</li>)}</ul></div>
        </section>
        <section className="ghl-study__section">
          <h2>Tools used</h2>
          <ul className="ghl-study__tools">{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </section>
      </div>
      <Link className="ghl-study__back" to={back}><ArrowLeft size={18} aria-hidden /> {backLabel}</Link>
    </article>
  )
}
