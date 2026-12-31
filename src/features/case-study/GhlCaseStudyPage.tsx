import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { ArrowLeft, ArrowUpRight, PlayCircle } from '@phosphor-icons/react'
import { HeadMeta } from '@/app/PageMeta'
import { RouteStage } from '@/app/RouteStage'
import { findGhlProject, ghlProjectPath, type GhlProject } from '@/content/ghl-projects'
import { site } from '@/content/site'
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

export function GhlCaseStudyPage() {
  const { project: id } = useParams()
  const location = useLocation()
  const project = findGhlProject(id)
  const source = location.state?.from
  const back = typeof source === 'string' && /^\/work\/case-studies(?:\?|$)/.test(source) ? source : '/work/case-studies?category=ghl'
  if (!project) return <RouteStage title="Case study not found" label="Page not found" />

  return (
    <article className="ghl-study">
      <HeadMeta title={`${project.name} | ${site.name}`} description={project.summary} path={ghlProjectPath(project.id)} />
      <nav aria-label="Project navigation">
        <Link className="ghl-study__back" to={back}><ArrowLeft size={18} aria-hidden /> Back to projects</Link>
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
        <section className="ghl-study__section">
          <h2>System screenshots</h2>
          <div className="ghl-study__screens">
            {project.screenshots.map((shot) => (
              <figure key={shot.label}>
                {shot.image ? <a href={shot.image.src} target="_blank" rel="noopener noreferrer"><img src={shot.image.src} alt={shot.image.alt} width={shot.image.width} height={shot.image.height} loading="lazy" decoding="async" /></a> : <div className="ghl-study__pending">Screenshot coming soon</div>}
                <figcaption><h3>{shot.label}</h3><p>{shot.description}</p></figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="ghl-study__split" aria-label="Benefits and limitations">
          <div><h2>Business benefits</h2><ul>{project.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul></div>
          <div><h2>Demo limitations</h2><ul>{project.limitations.map((limit) => <li key={limit}>{limit}</li>)}</ul></div>
        </section>
        <section className="ghl-study__section">
          <h2>Tools used</h2>
          <ul className="ghl-study__tools">{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </section>
      </div>
      <Link className="ghl-study__back" to={back}><ArrowLeft size={18} aria-hidden /> Back to projects</Link>
    </article>
  )
}
